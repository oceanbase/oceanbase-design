import { render } from '@testing-library/react';
import React from 'react';
import ConfigProvider from '../../config-provider';
import type { ModalConfig } from '../../config-provider';
import Modal from '../index';
import type { ModalProps } from '../Modal';

const renderModal = (props: Partial<ModalProps> = {}, config?: ModalConfig) => {
  const result = render(
    <ConfigProvider modal={config}>
      <Modal title="title" open {...props}>
        content
      </Modal>
    </ConfigProvider>
  );
  const getStyle = (selector: string) =>
    getComputedStyle(document.querySelector(selector) as HTMLElement);
  return { ...result, getStyle };
};

const getStyleText = () =>
  Array.from(document.querySelectorAll('style'))
    .map(style => style.textContent)
    .join('\n');

describe('Modal scrollMode', () => {
  // jsdom resolves conflicting declarations by source order instead of specificity, so we assert
  // on `maxHeight`: it is only written by our style and it encodes the top and bottom gaps.
  it('should keep antd behavior by default', () => {
    const { getStyle, unmount } = renderModal();
    const modal = document.querySelector('.ant-modal') as HTMLElement;
    expect(modal.className).not.toContain('ant-modal-scroll-inside');
    // `outside` mode adds no cap, so the modal grows and the overlay scrolls.
    expect(getStyle('.ant-modal-content').maxHeight).toBe('');
    expect(getStyle('.ant-modal-content').display).toBe('block');
    unmount();
  });

  it('should cap the height and scroll the body in `inside` mode', () => {
    const { getStyle, unmount } = renderModal({ scrollMode: 'inside' });
    // `dvh` is written after `vh`, so it wins in browsers that support it.
    expect(getStyle('.ant-modal-content').maxHeight).toBe('calc(100dvh - 124px)');
    const contentStyle = getStyle('.ant-modal-content');
    expect(contentStyle.display).toBe('flex');
    expect(contentStyle.flexDirection).toBe('column');
    expect(getStyle('.ant-modal-header').flexShrink).toBe('0');
    expect(getStyle('.ant-modal-footer').flexShrink).toBe('0');
    expect(getStyle('.ant-modal-body').overflowY).toBe('auto');
    // Without this, the body refuses to shrink below its content and pushes the modal over height.
    expect(getStyle('.ant-modal-body').minHeight).toBe('0');
    unmount();
  });

  it('should write a `vh` fallback before `dvh`', () => {
    const { unmount } = renderModal({ scrollMode: 'inside' });
    const styleText = getStyleText();
    const vhIndex = styleText.indexOf('calc(100vh - 124px)');
    const dvhIndex = styleText.indexOf('calc(100dvh - 124px)');
    // The `dvh` declaration must come last so browsers that support it win.
    expect(vhIndex).toBeGreaterThan(-1);
    expect(dvhIndex).toBeGreaterThan(vhIndex);
    unmount();
  });

  it('should anchor the cap on the modal root so it survives the cssinjs hash scope', () => {
    const { unmount } = renderModal({ scrollMode: 'inside' });
    const styleText = getStyleText();
    // cssinjs prefixes every rule with `:where(.css-hash)`, and the hash class sits on
    // `.ant-modal-root` instead of `.ant-modal-wrap`. A rule that starts with the wrap would
    // never match in the browser, which silently disabled the height cap.
    expect(styleText).toContain('.ant-modal-root .ant-modal-wrap:not(.ant-modal-centered)');
    unmount();
  });

  it('should shrink the top gap on short screens', () => {
    const { unmount } = renderModal({ scrollMode: 'inside' });
    const styleText = getStyleText();
    const mediaIndex = styleText.indexOf('@media (max-height: 640px)');
    expect(mediaIndex).toBeGreaterThan(-1);
    // The short-screen cap reserves two 24px gaps instead of the 100px top gap.
    expect(styleText.slice(mediaIndex)).toContain('calc(100dvh - 48px)');
    unmount();
  });

  it('should use symmetric gaps for centered modals', () => {
    const { getStyle, unmount } = renderModal({ scrollMode: 'inside', centered: true });
    // antd centers the modal, so both gaps are equal and the cap reserves them on both sides.
    expect(getStyle('.ant-modal-content').maxHeight).toBe('calc(100dvh - 48px)');
    unmount();
  });

  it('should support configuring scrollMode globally', () => {
    const { getStyle, unmount } = renderModal({}, { scrollMode: 'inside' });
    expect(getStyle('.ant-modal-content').maxHeight).toBe('calc(100dvh - 124px)');
    unmount();
  });

  it('should let the prop override the global config', () => {
    const { getStyle, unmount } = renderModal({ scrollMode: 'outside' }, { scrollMode: 'inside' });
    expect(getStyle('.ant-modal-content').maxHeight).toBe('');
    unmount();
  });
});
