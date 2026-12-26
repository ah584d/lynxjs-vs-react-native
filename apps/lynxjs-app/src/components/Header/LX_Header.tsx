import { type ReactElement } from '@lynx-js/react';
import classNames from 'classnames';
import { Hamburger } from '@/components/Hamburger/LX_Hamburger';
import { usePerformanceMonitor } from '@/hooks/LX_usePerformanceMonitor.js';
import { usePerformanceStore } from '@/hooks/LX_usePerformanceStore.js';
import styles from './header.module.scss';

export function Header(): ReactElement {
  const { metrics } = usePerformanceMonitor();
  const isFpsVisible = usePerformanceStore(state => state.isFpsVisible);

  return (
    <view className={styles['header-row']}>
      <Hamburger />
      <view className={styles['title']}>
        <text className={classNames(styles['title-text'], styles['title-text-purple'])}>fliX</text>
        <text className={styles['title-text']}>trends</text>
      </view>
      <view className={styles['actions-container']}>
        <text className={classNames(styles['title-text'], styles['title-text-fps'], { [styles['title-text-fps-hidden']]: !isFpsVisible })}>
          {metrics.fps} fps
        </text>
      </view>
    </view>
  );
}
