import { useFocusEffect, useNavigation } from 'expo-router';
import { useCallback, useState, type ReactNode, type Ref } from 'react';
import { KeyboardAvoidingView, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useChrome } from '@/hooks/useChrome';
import { useScrollHandle, type ScrollHandle } from '@/hooks/useScrollHandle';
import { onTabReselect } from '@/stores/tabs';
import { colors, space } from '@/theme';
import { ELAmbient } from './ELAmbient';
import { ELEdge } from './ELEdge';
import { ELScrim } from './ELScrim';

export type { ScrollHandle };

export type MCScrollFrameProps = {
  /** Thanh nổi trên cùng. `onMedia` là true khi thanh đang nằm trên ảnh. */
  bar: (onMedia: boolean) => ReactNode;
  /** Chiều cao ảnh đầu trang nằm dưới thanh nổi. 0 thì nội dung bắt đầu dưới thanh. */
  mediaHeight?: number;
  /** Có thì kéo xuống để tải lại, và chạm tab đang mở ở đầu trang cũng tải lại (FR-018-03). */
  onReload?: () => Promise<unknown>;
  /** Thanh hành động đứng yên ở đáy, trên thanh tab. */
  footer?: ReactNode;
  onEndReached?: () => void;
  /** Ảnh cho quầng màu ở đầu trang, thường là ảnh nổi bật đầu tiên của trang. */
  ambient?: string;
  ref?: Ref<ScrollHandle>;
  children: ReactNode;
};

// Đánh dấu lớp nổi cho scripts/check-ui.mjs: nội dung cuộn qua dưới nó không tính là đè nhau.
const FLOAT = { dataSet: { float: '' } } as object;

// Phần đáy ảnh có tên và nút của banner: chạm tới thanh nổi thì thanh có nền, để chữ không lẫn vào nhau.
const CAPTION = 190;

/** Khung cuộn chung của mọi trang: thanh nổi, vùng an toàn, tải lại, cuộn lên đầu. */
export function MCScrollFrame({ bar, mediaHeight = 0, onReload, footer, onEndReached, ambient, ref, children }: MCScrollFrameProps) {
  const chrome = useChrome();
  const { list, y, toTop } = useScrollHandle(ref);
  const [barHeight, setBarHeight] = useState(chrome.top + 52);
  const [footHeight, setFootHeight] = useState(0);
  const [past, setPast] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const onMedia = mediaHeight > 0 && !past;

  const reload = useCallback(async () => {
    if (!onReload) return;
    setRefreshing(true);
    await onReload();
    setRefreshing(false);
  }, [onReload]);
  const navigation = useNavigation();
  useFocusEffect(
    useCallback(
      () =>
        onTabReselect(() => {
          // Trang con đang được đóng để về trang gốc, không cuộn và không tải lại nó.
          if ((navigation.getState()?.index ?? 0) > 0) return;
          if (y.current > 4) toTop();
          else void reload();
        }),
      [navigation, y, toTop, reload],
    ),
  );

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.page}>
      <ScrollView
        ref={list}
        scrollEventThrottle={32}
        onScroll={({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }) => {
          y.current = contentOffset.y;
          setPast(contentOffset.y > mediaHeight - barHeight - CAPTION);
          setScrolled(contentOffset.y > 4);
          if (contentOffset.y + layoutMeasurement.height > contentSize.height - 400) onEndReached?.();
        }}
        refreshControl={onReload ? <RefreshControl refreshing={refreshing} onRefresh={reload} progressViewOffset={barHeight} tintColor={colors['object-secondary']} /> : undefined}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ flexGrow: 1, paddingTop: mediaHeight ? 0 : barHeight + space[2], paddingBottom: footer ? footHeight : chrome.bottom }}
        scrollIndicatorInsets={{ top: barHeight - chrome.insets.top }}
        style={styles.page}
      >
        {ambient && <ELAmbient source={ambient} />}
        {children}
      </ScrollView>
      <View {...FLOAT} pointerEvents="box-none" onLayout={(event) => setBarHeight(event.nativeEvent.layout.height)} style={[styles.bar, { paddingTop: chrome.top }]}>
        {onMedia ? <ELScrim direction="down" style={styles.scrim} /> : scrolled && <ELEdge />}
        {bar(onMedia)}
      </View>
      {footer && (
        <View {...FLOAT} onLayout={(event) => setFootHeight(event.nativeEvent.layout.height)} style={[styles.foot, { paddingBottom: chrome.bottom }]}>
          {/* Nội dung cuộn qua dưới nút thì tan vào nền, không lộ chữ quanh nút. */}
          <ELScrim melt style={styles.fade} />
          {footer}
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors['bg-layer-1'] },
  bar: { position: 'absolute', top: 0, left: 0, right: 0 },
  scrim: { bottom: -24 },
  fade: { top: -32 },
  foot: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});
