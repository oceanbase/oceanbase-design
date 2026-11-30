import React, { useState } from 'react';
import { Button, Modal, Radio, Space, theme } from '@oceanbase/design';

export default () => {
  const [open, setOpen] = useState(false);
  // Grow the content after the modal is opened to verify the modal itself does not move.
  const [contentHeight, setContentHeight] = useState(240);
  // `inside` caps the height and scrolls the content area; `outside` scrolls the whole overlay.
  const [scrollMode, setScrollMode] = useState<'inside' | 'outside'>('inside');
  const { token } = theme.useToken();

  return (
    <>
      <Button
        type="primary"
        onClick={() => {
          setOpen(true);
        }}
      >
        Open over height Modal
      </Button>
      <Modal
        title="Over height Modal"
        open={open}
        scrollMode={scrollMode}
        onOk={() => {
          setOpen(false);
        }}
        onCancel={() => {
          setOpen(false);
        }}
      >
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Space wrap>
            <Button
              onClick={() => {
                setContentHeight(Math.min(contentHeight + 200, 1200));
              }}
            >
              Grow content
            </Button>
            <Button
              disabled={contentHeight === 240}
              onClick={() => {
                setContentHeight(240);
              }}
            >
              Reset
            </Button>
            <Radio.Group
              optionType="button"
              value={scrollMode}
              onChange={e => {
                setScrollMode(e.target.value);
              }}
              options={[
                { label: 'Scroll content area', value: 'inside' },
                { label: 'Scroll whole page', value: 'outside' },
              ]}
            />
          </Space>
          <div
            style={{
              height: contentHeight,
              background: token.colorFillQuaternary,
              borderRadius: token.borderRadiusMD,
              padding: 12,
            }}
          >
            With scrollMode=&quot;inside&quot; the top gap is fixed at 100px (24px on short screens)
            and the content area scrolls once it exceeds the viewport, so the modal never moves and
            the header and footer stay visible. Switch to scrollMode=&quot;outside&quot; to leave
            the height uncapped and scroll the whole overlay instead. scrollMode defaults to
            &quot;outside&quot;.
          </div>
        </Space>
      </Modal>
    </>
  );
};
