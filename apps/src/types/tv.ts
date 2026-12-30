import type { PlaySource } from '@/stores/playback';
import type { ContentCard } from './content';
import type { Channel, Program } from './live';

export type SubtitleLang = 'vi' | 'en' | 'zh';

/** Kênh ở tab Truyền hình: thêm vài trường mà Thể thao và Tìm kiếm không cần. */
export type TvChannel = Channel & {
  /** Ảnh đứng thay cho hình khi chưa nối luồng phát thật. */
  image: string;
  /** Phụ đề AI mà kênh đang có (FR-106-01). */
  subtitles: SubtitleLang[];
  /** Đoạn đang tua lại được, tính bằng giây; 0 là kênh không cho tua. */
  timeshiftSec: number;
  isForKids: boolean;
};

export type ChannelGroup = { id: string; name: string; channelIds: string[] };
export type ChannelList = { groups: ChannelGroup[]; channels: TvChannel[]; /** Có giá trị khi mất mạng và đây là bản máy đã lưu. */ savedAt: string | null };

/** Bản xem lại của một chương trình đã phát (API-032-01). */
export type CatchupStatus = 'AVAILABLE' | 'PROCESSING' | 'EXPIRED' | 'NOT_ALLOWED' | 'NO_CATCHUP';
export type Schedule = {
  programs: Program[];
  /** Những ngày có trong lịch, tính từ hôm nay; rỗng là kênh chưa có lịch nào. */
  days: number[];
  savedAt: string | null;
};

/** Tín hiệu của kênh (API-107-01). */
export type ChannelSignal = { status: 'ON_AIR' | 'INCIDENT' | 'OFF_AIR'; /** Lúc bắt đầu gián đoạn. */ since: string | null; /** Lúc kênh nghỉ phát trở lại. */ resumeAt: string | null };
export type Alternatives = { channels: TvChannel[]; title: ContentCard | null };

/** Nguồn phát của kênh. Đang xem lại thì kèm chương trình, để ghi giờ và ngày phát. */
export type TvSource = PlaySource & { program?: Program };

export type Reminder = { id: string; title: string; channelId: string; startAt: string };
