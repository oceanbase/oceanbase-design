import React from 'react';
import { render } from '@testing-library/react';
import ConfigProvider from '../../config-provider';
import Alert from '../index';
import type { AlertRef } from '../index';

describe('Alert', () => {
  it('ref should forward to the underlying antd alert', () => {
    const ref = React.createRef<AlertRef>();
    const { container } = render(
      <ConfigProvider>
        <Alert ref={ref} message="Hello" />
      </ConfigProvider>
    );

    expect(ref.current).toBeTruthy();
    expect(ref.current?.nativeElement).toBe(container.querySelector('.ant-alert'));
  });

  it('should keep the ErrorBoundary static property', () => {
    expect(Alert.ErrorBoundary).toBeTruthy();
  });
});
