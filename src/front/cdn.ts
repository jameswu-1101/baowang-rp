const version = 'release-5.47.5'
const host = 'https://gw-fluid-assets.bjravv03.com'

function asset(path: string) {
  return `${host}/${path}?version=${version}`
}

export const logoUrl = asset('logo/vd001/bd1-white_logo.png')
export const bannerVideo = asset('sport/home-partnership/vd001/bd1-v4_home-banner_md.mp4')
export const bannerVideoLg = asset('sport/home-partnership/vd001/bd1-v4_home-banner_lg.mp4')

export const menuIcons: Record<string, string> = {
  hot: asset('header/v4_hotGame@3x.png'),
  足球: asset('header/v4_football@3x.png'),
  籃球: asset('header/v4_basketball@3x.png'),
  網球: asset('header/v4_tennis@3x.png'),
  乒乓球: asset('header/v4_tableTennis@3x.png'),
  電子競技: asset('header/v4_eSportGameGroupPC@3x.png'),
  電競體育: asset('header/v4_eSportBallGroup@3x.png'),
  羽毛球: asset('header/v4_badminton@3x.png'),
  棒球: asset('header/v4_baseball@3x.png'),
  live: asset('header/liveGame/vd001/bd1-v4_liveGame@3x.png'),
  dealer: asset('side-menu/casino/v4_dealer@3x.png'),
  esport: asset('side-menu/casino/v4_esport@3x.png'),
  board: asset('side-menu/casino/v4_board@3x.png'),
  lotto: asset('side-menu/casino/v4_lotto@3x.png'),
  electronic: asset('side-menu/casino/v4_slot@3x.png'),
  slot: asset('side-menu/casino/v4_slot@3x.png'),
  jackpot: asset('side-menu/casino/v4_jackpot@3x.png'),
  betRecord: asset('side-menu/casino/v4_record@3x.png'),
  fundRecord: asset('side-menu/casino/v4_record@3x.png'),
  support: asset('side-menu/casino/v4_customer-service@3x.png'),
}

const picture = 'https://gw-be-source.bjravv03.com'

export const esportIcons: Record<string, string> = {
  全部: asset('header/v4_hotGame@3x.png'),
  英雄聯盟: asset('sport/icon/esport/light/v4_103_LOL@3x.png'),
  無畏契約: asset('sport/icon/esport/light/v4_107_Valorant@3x.png'),
  王者榮耀: asset('sport/icon/esport/light/v4_106_KingOfGlory@3x.png'),
  反恐精英: asset('sport/icon/esport/light/v4_105_CS2@3x.png'),
  刀塔: asset('sport/icon/esport/light/v4_104_DOTA2@3x.png'),
  彩虹六號: asset('sport/icon/esport/light/v4_109_RainbowSix@3x.png'),
  星海爭霸: asset('sport/icon/esport/light/v4_112_StarCraft@3x.png'),
}

export const boardCovers = [
  `${picture}/tiger/prod/thirdparty/jdb/zh-hk/7_7008.png`,
  `${picture}/tiger/prod/thirdparty/jdb/zh-hk/7_7009.png`,
  `${picture}/tiger/prod/thirdparty/db-fish/zh-hk/200.png`,
  `${picture}/tiger/prod/thirdparty/ky/zh-hk/550.png`,
  `${picture}/tiger/prod/thirdparty/ky/zh-hk/520.png`,
  `${picture}/tiger/prod/thirdparty/ky/zh-hk/530.png`,
  `${picture}/tiger/prod/thirdparty/v8/zh-hk/510.png`,
  `${picture}/tiger/prod/thirdparty/jdb/zh-hk/7_7001.png`,
  `${picture}/tiger/prod/thirdparty/jdb/zh-hk/7_7002.png`,
  `${picture}/tiger/prod/thirdparty/jdb/zh-hk/7_7003.png`,
  `${picture}/tiger/prod/thirdparty/ag/zh-hk/UH01.png`,
]

export const boardVendors = [
  asset('casino/board/logo/grey-logo/DB_FISHING_light@2x.webp'),
  asset('casino/board/logo/grey-logo/KY_light@2x.webp'),
  asset('casino/board/logo/grey-logo/V8_light@2x.webp'),
  asset('casino/board/logo/grey-logo/JDB_light@2x.webp'),
  asset('casino/board/logo/grey-logo/CHOICE_light@2x.webp'),
]

export const slotCovers = [
  `${picture}/tiger/prod/thirdparty/new/38/zh_cn/49.png`,
  `${picture}/tiger/prod/thirdparty/new/18/zh_cn/0_14110.png`,
  `${picture}/tiger/prod/thirdparty/new/22/zh_cn/vswaysmahwin2.png`,
  `${picture}/tiger/prod/thirdparty/new/38/zh_cn/540.png`,
  `${picture}/tiger/prod/thirdparty/new/38/zh_cn/103.png`,
  `${picture}/tiger/prod/thirdparty/new/18/zh_cn/0_14098.png`,
  `${picture}/tiger/prod/thirdparty/pp/zh-hk/vs20olympgate.png`,
  `${picture}/tiger/prod/thirdparty/new/38/zh_cn/655.png`,
  `${picture}/tiger/prod/thirdparty/new/38/zh_cn/705.png`,
  `${picture}/tiger/prod/thirdparty/new/38/zh_cn/110.png`,
]

export const slotVendorsLogos = [
  asset('bet-record/jili.png'),
  asset('bet-record/v4_jdb.png'),
  asset('bet-record/pp.png'),
  asset('bet-record/v4_pt.png'),
  asset('casino/slot-machine/icon_slot_machine_promotion.png'),
]

export const jackpotLogo = asset('casino/slot-machine/jackpot/jackpot-logo@3x.png')
export const serviceLogo = asset('logo/vd001/bd1-customer-service-logo.png')

export const promoBanners = [
  `${picture}/tiger/prod/upload/promotion/img.db61207f3e.1748857428700.png`,
  `${picture}/tiger/prod/upload/promotion/img.3275510b5b.1770275202114.png`,
  `${picture}/tiger/prod/upload/promotion/img_19496eca-c353-4709-a71b-95a29e54b98a.png`,
  `${picture}/tiger/prod/upload/promotion/img_edf7f3ec-35a1-4870-a8cc-ce5b8c3e50ce.png`,
  `${picture}/tiger/prod/upload/promotion/img_ec7d8cb5-14fe-45c1-8302-914e890b0eba.png`,
  `${picture}/tiger/prod/upload/promotion/img_45142a4e-9b2e-46b8-951f-0d64f3323ad0.png`,
  `${picture}/tiger/prod/upload/promotion/img_44fe8c61-a399-46e9-aa4c-513cc37e7228.png`,
  `${picture}/tiger/prod/upload/promotion/img_abc493a3-56e8-4b77-9dd1-a3b2cf43d5fb.png`,
]

export const partners = [
  asset('footer/vd001/bd1-endorsementSign.png'),
  asset('footer/vd001/bd1-chelsea.png'),
  asset('footer/vd001/bd1-officialPartner.png'),
  asset('footer/vd001/bd1-newcastleClub.png'),
  asset('footer/vd001/bd1-bournemouth.png'),
  asset('footer/vd001/bd1-sunderland.png'),
]

export const stars = [
  { name: '梅西', src: 'https://nwimg.8xdfd3t6f.com/badge/players/97781.png' },
  { name: '姆巴佩', src: 'https://nwimg.8xdfd3t6f.com/badge/players/27462.png' },
  { name: '哈蘭德', src: 'https://nwimg.8xdfd3t6f.com/badge/players/27421.png' },
  { name: '塞爾吉奧.拉莫斯', src: 'https://nwimg.8xdfd3t6f.com/badge/players/74310.png' },
  { name: '羅德里戈', src: 'https://nwimg.8xdfd3t6f.com/badge/players/27424.png' },
  { name: '基米希', src: 'https://nwimg.8xdfd3t6f.com/badge/players/27349.png' },
  { name: '本澤馬', src: 'https://nwimg.8xdfd3t6f.com/badge/players/24603.png' },
  { name: '貝林漢姆', src: 'https://nwimg.8xdfd3t6f.com/badge/players/27458.png' },
  { name: '凱恩', src: 'https://nwimg.8xdfd3t6f.com/badge/players/27352.png' },
  { name: '文班亞馬', src: 'https://nwimg.8xdfd3t6f.com/badge/players/68362.png' },
  { name: '德科洛', src: 'https://nwimg.8xdfd3t6f.com/badge/players/96914.png' },
  { name: '拉金', src: 'https://nwimg.8xdfd3t6f.com/badge/players/5581.png' },
]
