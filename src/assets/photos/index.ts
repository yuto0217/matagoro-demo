/**
 * 宿の写真。本物の写真が届くまでの見本として、写真ライブラリの AI で生成したイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import bath2 from './bath2.webp'
import food from './food.webp'
import hero from './hero.webp'
import lounge from './lounge.webp'
import meal2 from './meal2.webp'
import room1 from './room1.webp'
import room2 from './room2.webp'
import spot1 from './spot1.webp'
import spot2 from './spot2.webp'
import welcome from './welcome.webp'

type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（緑の山を背にした民宿） */
  hero,
  /** トップの WELCOME の1つ目・アクセス・ご利用案内のページの上（宿の外観） */
  exterior: hero,
  /** トップの WELCOME の2つ目・B案のトップ（岩風呂） */
  welcome,
  /** 館内施設のページの上（お刺身） */
  lounge,
  /** 客室（和室） */
  room1,
  /** 客室（和室） */
  room2,
  /** お料理・WELCOME の3つ目（地魚のお刺身） */
  meal1: lounge,
  /** お料理（和食のお膳） */
  meal2,
  /** 土地の魅力（漁港と漁船） */
  food,
  /** お料理の例（お刺身） */
  dish: lounge,
  /** 周辺の景色（海に沈む夕日） */
  spot1,
  /** 周辺観光のページの上・A案のトップ（西伊豆の海岸） */
  spot2,
  /** 温泉（岩風呂） */
  bath1: welcome,
  /** 温泉（お風呂） */
  bath2,
}
