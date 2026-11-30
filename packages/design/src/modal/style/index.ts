import type { CSSObject } from '@ant-design/cssinjs';
import type { FullToken, GenerateStyle } from '../../theme/interface';
import { genStyleHooks } from '../../_util/genComponentStyleHook';

export type ModalToken = FullToken<'Modal'>;

/**
 * Emit `vh` before `dvh` so browsers without `dvh` keep the `vh` fallback,
 * while mobile browsers follow the visible viewport instead of jumping when
 * the address bar shows or hides.
 */
const viewportMaxHeight = (offset: number) => ({
  _multi_value_: true as const,
  value: [`calc(100vh - ${offset}px)`, `calc(100dvh - ${offset}px)`],
});

export const genModalStyle: GenerateStyle<ModalToken> = (token: ModalToken): CSSObject => {
  const { antCls, iconCls, componentCls, marginLG, fontSizeHeading3, colorSplit, calc } = token;
  // Default gap between the viewport top and the modal.
  const top = 100;
  // Minimum gap between the modal and the viewport bottom.
  const viewportGap = token.paddingLG;
  // Below this viewport height the fixed 100px top gap leaves too little room,
  // so it shrinks to the bottom gap.
  const shortScreenHeight = 640;
  const dialogCls = `${componentCls}:not(${componentCls}-confirm):not(${componentCls}-progress)`;
  // Opt-in class for `scrollMode="inside"`. The default (`outside`) adds no class, so antd's
  // overlay scrolling is left untouched.
  const insideScrollCls = `${componentCls}${componentCls}-scroll-inside`;
  // cssinjs prepends the style hash to the first selector of every rule, and the hash class
  // lives on `.ant-modal-root` (not on `.ant-modal-wrap`). Anchor top-level selectors on the
  // root so the generated `:where(.css-hash).ant-modal-root ...` rules actually match.
  const rootCls = `${componentCls}-root`;

  return {
    /**
     * Over-height adaptation, enabled by `scrollMode="inside"` (or `modal.scrollMode`):
     * 1. the top gap is a constant, so growing content never moves the modal
     * 2. the bottom gap is reserved by the modal padding
     * 3. the content is capped by `maxHeight` and the body scrolls, keeping header/footer visible
     * The default `outside` mode leaves all of this off and lets the whole overlay scroll.
     */
    [`${rootCls} ${componentCls}-wrap:not(${componentCls}-centered) ${insideScrollCls}`]: {
      // The top gap never depends on the content height, so content growth
      // (validation errors, async data, expanding panels) does not move the modal.
      top,
      // Reserve the bottom gap; it is part of the `maxHeight` expression below.
      paddingBottom: viewportGap,
    },
    // The cap shares the same terms as the anchor, so the modal always fits.
    [`${rootCls} ${componentCls}-wrap:not(${componentCls}-centered) ${insideScrollCls} ${componentCls}-content`]:
      {
        maxHeight: viewportMaxHeight(top + viewportGap),
      },
    // Centered modals are vertically centered by antd, so both gaps stay equal.
    [`${rootCls} ${componentCls}-wrap${componentCls}-centered ${insideScrollCls} ${componentCls}-content`]:
      {
        maxHeight: viewportMaxHeight(viewportGap * 2),
      },
    // Keep this media query after the caps above so the short-screen values win.
    [`@media (max-height: ${shortScreenHeight}px)`]: {
      [`${rootCls} ${componentCls}-wrap:not(${componentCls}-centered) ${insideScrollCls}`]: {
        top: viewportGap,
        [`${componentCls}-content`]: {
          maxHeight: viewportMaxHeight(viewportGap * 2),
        },
      },
    },
    // Keep header and footer visible, and let the body scroll when over height.
    [`${rootCls} ${insideScrollCls}`]: {
      [`${componentCls}-content`]: {
        display: 'flex',
        flexDirection: 'column',
      },
      [`${componentCls}-header`]: {
        flexShrink: 0,
      },
      [`${componentCls}-body`]: {
        flex: '1 1 auto',
        // Allow the body to shrink below its content height, so it can scroll.
        minHeight: 0,
        overflowY: 'auto',
      },
      [`${componentCls}-footer`]: {
        flexShrink: 0,
      },
    },
    /* Modal */
    [`${dialogCls}`]: {
      [`${componentCls}-content`]: {
        paddingBlock: token.padding,
        [`${componentCls}-close`]: {
          marginTop: token.marginXXS,
          marginRight: token.marginXXS,
        },
        [`${componentCls}-header`]: {
          position: 'relative',
          marginBottom: 0,
          paddingBottom: token.padding,
          [`${componentCls}-title`]: {
            fontSize: fontSizeHeading3,
            [iconCls]: {
              fontSize: token.fontSizeLG,
            },
          },
          [`${componentCls}-title-wrapper`]: {
            display: 'flex',
            alignItems: 'center',
          },
          [`${componentCls}-title-content`]: {
            lineHeight: token.lineHeightLG,
            marginInlineEnd: token.marginXS,
          },
          [`${componentCls}-document-divider`]: {
            marginInline: 0,
            height: token.size,
          },
          [`${componentCls}-document-icon`]: {
            display: 'inline-block',
            color: token.colorIcon,
            fontSize: token.fontSizeLG,
            cursor: 'pointer',
            '&:hover': {
              color: token.colorLinkHover,
            },
            '&:active': {
              color: token.colorLinkActive,
            },
          },
          [`${componentCls}-document-default-icon`]: {
            marginBottom: -2,
          },
          // 使用伪元素创建贯通的分割线
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '1px',
            backgroundColor: colorSplit,
            // antd Modal content默认padding通常是24px，使用负margin让分割线贯通
            // 如果antd使用其他padding值，可能需要调整
            marginLeft: calc(token.paddingLG).mul(-1).equal(),
            marginRight: calc(token.paddingLG).mul(-1).equal(),
          },
        },
        [`${componentCls}-body`]: {
          marginInline: calc(token.marginLG).mul(-1).equal(),
          paddingInline: token.paddingLG,
          paddingBlock: token.paddingLG,
        },
      },
      [`${componentCls}-footer`]: {
        paddingTop: token.padding,
        marginTop: 0,
        [`${antCls}-btn`]: {
          height: 28,
          minHeight: 28,
        },
        [`${componentCls}-footer-content`]: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          [`${componentCls}-footer-extra`]: {
            marginInlineEnd: token.margin,
            // make extra align to start
            textAlign: 'start',
          },
        },
      },
      [`&${componentCls}-no-title`]: {
        [`${componentCls}-content`]: {
          paddingBlockStart: 0,
        },
      },
      [`&${componentCls}${componentCls}-no-footer`]: {
        [`${componentCls}-content`]: {
          paddingBlockEnd: 0,
        },
      },
    },
    /* Modal.Progress */
    [`${componentCls}${componentCls}-progress`]: {
      [`${componentCls}-content`]: {
        padding: token.paddingLG,
        [`${componentCls}-close`]: {
          marginTop: token.marginSM,
          marginRight: token.marginXXS,
        },
        [`${componentCls}-header`]: {
          textAlign: 'center',
          marginBottom: token.marginXXL,
          [`${componentCls}-title`]: {
            fontSize: fontSizeHeading3,
          },
        },
        [`${componentCls}-body`]: {
          textAlign: 'center',
          [`${componentCls}-progress-loading`]: {
            fontSize: 200,
            color: token.colorInfo,
          },
          [`${componentCls}-progress-description`]: {
            marginTop: token.marginXXL,
            color: token.colorTextTertiary,
          },
          // should align to left for Alert
          [`${antCls}-alert`]: {
            textAlign: 'left',
          },
        },
        [`${componentCls}-footer`]: {
          textAlign: 'center',
          [`${antCls}-btn`]: {
            height: 28,
            minHeight: 28,
          },
        },
      },
    },
    /* Modal.method() */
    [`${componentCls}-confirm`]: {
      [`${componentCls}-content`]: {
        padding: token.paddingLG,
      },
      [`${componentCls}-body`]: {
        [`${componentCls}-confirm-title`]: {
          fontSize: fontSizeHeading3,
        },
        [`${componentCls}-confirm-body > ${token.iconCls}`]: {
          height: calc(token.fontSizeHeading3).mul(token.lineHeight).equal(),
        },
        [`${componentCls}-confirm-paragraph`]: {
          rowGap: token.marginSM,
        },
        [`${componentCls}-confirm-content`]: {
          color: token.colorTextSecondary,
        },
        [`${componentCls}-confirm-btns`]: {
          marginTop: marginLG,
          [`${antCls}-btn`]: {
            height: 28,
            minHeight: 28,
          },
        },
      },
    },
  };
};

export default genStyleHooks('Modal', token => {
  return [genModalStyle(token as ModalToken)];
});
