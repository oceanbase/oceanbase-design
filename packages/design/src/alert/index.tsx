import React, { useContext } from 'react';
import { Alert as AntAlert } from 'antd';
import type { AlertProps as AntAlertProps } from 'antd/es/alert';
import type { AlertRef } from 'antd/es/alert/Alert';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
} from '@oceanbase/icons';
import classNames from 'classnames';
import ConfigProvider from '../config-provider';
import useStyle from './style';

export * from 'antd/es/alert';
export type { AlertRef } from 'antd/es/alert/Alert';

export interface AlertProps extends AntAlertProps {
  ghost?: boolean;
  mini?: boolean;
}

const iconMapOutlined = {
  success: <CheckCircleOutlined />,
  info: <InfoCircleOutlined />,
  error: <CloseCircleOutlined />,
  warning: <ExclamationCircleOutlined />,
};

type CompoundedComponent = React.ForwardRefExoticComponent<
  AlertProps & React.RefAttributes<AlertRef>
> & {
  ErrorBoundary: typeof AntAlert.ErrorBoundary;
};

const Alert = React.forwardRef<AlertRef, AlertProps>(
  (
    {
      type: typeProp,
      showIcon = true,
      closable,
      closeIcon,
      ghost,
      mini,
      banner,
      action,
      prefixCls: customizePrefixCls,
      className,
      ...restProps
    },
    ref
  ) => {
    // banner exists and type is empty, use warning type by default for correct icon
    const type = (banner && !typeProp ? 'warning' : typeProp) || 'info';
    const { getPrefixCls } = useContext(ConfigProvider.ConfigContext);
    const prefixCls = getPrefixCls('alert', customizePrefixCls);
    const [wrapCSSVar] = useStyle(prefixCls);
    const alertCls = classNames(
      {
        [`${prefixCls}-closable`]: closable || closeIcon,
        [`${prefixCls}-ghost`]: ghost,
        [`${prefixCls}-mini`]: mini,
        [`${prefixCls}-with-action`]: !!action,
      },
      className
    );
    return wrapCSSVar(
      <AntAlert
        ref={ref}
        type={type}
        showIcon={showIcon}
        closable={closable}
        closeIcon={closeIcon}
        banner={banner}
        icon={iconMapOutlined[type]}
        action={action}
        prefixCls={customizePrefixCls}
        className={alertCls}
        {...restProps}
      />
    );
  }
) as CompoundedComponent;

Alert.ErrorBoundary = AntAlert.ErrorBoundary;

if (process.env.NODE_ENV !== 'production') {
  Alert.displayName = AntAlert.displayName;
}

export default Alert;
