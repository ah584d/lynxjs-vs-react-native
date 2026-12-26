import { type ReactElement } from '@lynx-js/react';
import { useMovieStore } from '@fennex-sand/hooks';
import classNames from 'classnames';
import appInfo from '@/common/version.json';
import { Hamburger } from '../Hamburger/LX_Hamburger';
import { Performance } from '../PerformanceMetrics/LX_PerformanceMetrics';
import { ThemeToggle } from '../ThemeToggle/LX_ThemeToggle';
import styles from './menuCurtain.module.scss';

export function MenuCurtain(): ReactElement {
  const menuOpened = useMovieStore(state => state.menuOpened);

  return (
    <view
      className={classNames(styles.container, {
        [styles.open]: menuOpened,
        [styles.closed]: !menuOpened,
      })}>
      <view className={styles.topRow}>
        <Hamburger />
        <ThemeToggle />
      </view>
      <Performance />
      <text className={styles.version}>v{appInfo.version}</text>
    </view>
  );
}
