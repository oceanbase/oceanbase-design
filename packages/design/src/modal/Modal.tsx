import { Modal as AntModal } from 'antd';
import type { ModalFuncProps, ModalProps as AntModalProps } from 'antd/es/modal';
import {
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
} from '@oceanbase/icons';
import classNames from 'classnames';
import React, { useContext, useMemo } from 'react';
import ConfigProvider from '../config-provider';
import type { ConfigConsumerProps } from '../config-provider';
import Space from '../space';
import { modal } from '../static-function';
import { Document, type DocumentType } from '../_util';
import useStyle from './style';

export interface ModalProps extends AntModalProps {
  extra?: React.ReactNode;
  document?: DocumentType;
  /**
   * Which container scrolls when the content is taller than the viewport.
   * - `inside`: cap the height and scroll the content area, keeping header and footer visible
   * - `outside`: leave the height uncapped and scroll the whole overlay (antd behavior)
   * Can also be configured globally via `ConfigProvider` `modal.scrollMode`.
   * @default 'outside'
   */
  scrollMode?: 'inside' | 'outside';
}

const Modal = ({
  title,
  extra,
  footer,
  document,
  scrollMode,
  prefixCls: customizePrefixCls,
  className,
  ...restProps
}: ModalProps) => {
  const {
    getPrefixCls,
    locale: contextLocale,
    modal: modalContext,
  } = useContext<ConfigConsumerProps>(ConfigProvider.ConfigContext);
  const prefixCls = getPrefixCls('modal', customizePrefixCls);
  const [wrapCSSVar] = useStyle(prefixCls);

  const mergedScrollMode = scrollMode ?? modalContext?.scrollMode ?? 'outside';

  const viewDocument = contextLocale?.global?.viewDocument;

  const modalTitle = useMemo(() => {
    if (!title && !document) {
      return title;
    }
    if (!title) {
      return null;
    }
    if (!document) {
      return title;
    }

    return (
      <div
        className={`${prefixCls}-title-wrapper`}
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <span className={`${prefixCls}-title-content`}>{title}</span>
        <Document document={document} prefixCls={prefixCls} viewDocument={viewDocument} />
      </div>
    );
  }, [title, document, prefixCls, viewDocument]);

  const modalCls = classNames(
    {
      [`${prefixCls}-no-title`]: !title && !document,
      [`${prefixCls}-no-footer`]: footer === false || footer === null,
      [`${prefixCls}-scroll-inside`]: mergedScrollMode === 'inside',
    },
    className
  );

  return wrapCSSVar(
    <AntModal
      destroyOnClose={true}
      title={modalTitle}
      // convert false to null to hide .ant-modal-footer dom
      // ref: https://github.com/ant-design/ant-design/blob/master/components/modal/Modal.tsx#L105
      footer={
        footer === false
          ? null
          : extra
            ? originNode => (
                <div className={`${prefixCls}-footer-content`}>
                  <div className={`${prefixCls}-footer-extra`}>{extra}</div>
                  <Space>{originNode}</Space>
                </div>
              )
            : footer
      }
      prefixCls={customizePrefixCls}
      className={modalCls}
      {...restProps}
    />
  );
};

// 替换 Modal 上的静态方法，支持消费 ConfigProvider 配置
// 注意: 不能使用 Modal.info = modal.info 进行属性赋值，需要新建函数赋值，否则仍然无法消费 ConfigProvider 配置
Modal.info = (props: ModalFuncProps) =>
  modal.info({
    // use outlined icon
    icon: <InfoCircleOutlined />,
    ...props,
  });
Modal.success = (props: ModalFuncProps) =>
  modal.success({
    icon: <CheckCircleOutlined />,
    ...props,
  });
Modal.error = (props: ModalFuncProps) =>
  modal.error({
    icon: <CloseCircleOutlined />,
    ...props,
  });
Modal.warning = (props: ModalFuncProps) =>
  modal.warning({
    icon: <ExclamationCircleOutlined />,
    ...props,
  });
Modal.warn = (props: ModalFuncProps) =>
  modal.warning({
    icon: <ExclamationCircleOutlined />,
    ...props,
  });
Modal.confirm = (props: ModalFuncProps) =>
  modal.confirm({
    icon: <ExclamationCircleOutlined />,
    ...props,
  });
Modal.useModal = AntModal.useModal;
Modal.destroyAll = AntModal.destroyAll;
Modal.config = AntModal.config;

Modal._InternalPanelDoNotUseOrYouWillBeFired = AntModal._InternalPanelDoNotUseOrYouWillBeFired;

if (process.env.NODE_ENV !== 'production') {
  Modal.displayName = AntModal.displayName;
}

export default Modal;
