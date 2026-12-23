# 雨停以前　製作與素材紀錄

《雨停以前》是原創單人遊戲，使用 Codex 協作開發。定中高中、人物與事件均屬虛構。本清單同時適用於網頁、桌面版與宣傳片。

## 遊戲內的錄音與配樂

- 十首遊戲樂曲包含四首結局曲，以專案程式的振盪器、泛音、濾波、包絡與空間殘響合成。沒有取樣其他錄音或引用現有歌曲。樂譜與合成程式在 soundtrack.py。
- 降雨、雷、海、腳步、衣料、心跳、呼吸、滑門、鐘聲、收音機、鋼琴、電流等均為原創程序合成音。來源為 soundtrack.py 、field-sounds.py 與 footsteps.py。七種腳下材質、金屬櫃門與兩種鞋音搭配現場計算的立體殘響。室內回應由程式生成，未取樣外部空間錄音。
- roomtones.py 合成雨棚、車流、通風扇、飲水機、錄音機、排水溝、水管和低頻電流八種循環聲。遊戲把聲音定位在實體物件上，讓門和牆改變傳到耳邊的頻率。列車的聲源隨車廂移動。
- duty-sounds.py 為〈兩人值日〉合成 24 個聲音檔，包含原創風琴曲〈靠近水的地方〉、第二次試音的八秒餘音、四個可彈的簧片音色、試鈴、皮風箱、踏板與器材聲。以振盪器、諧波疊加、濾波雜訊及合成殘響製作。沒有使用外部取樣或現成曲目。講堂的動作回放只保留遊戲內的移動與按鍵。
- handprint-sounds.py 為四章的「指印」合成 12 段立體聲。每章各有前奏聲響、手勢音效與短曲。銅件、衣料、木門和黏膠使用自行設計的濾波、摩擦雜訊與振動模型，沒有外部錄音。最後一張清樣揭開時，本作的五音動機才完整出現。
- matinee-sounds.py 為《讓路》另寫一首 68 秒鋼琴與茶碗合奏，以振動模型、槌頭濾波和立體聲殘響合成。同一程式產生電動布幕、走片、啟動、煞停、倒帶、齒孔和三種椅腳等九段聲音。放映機按位置發聲，鋼琴隨音樂音量調整。故事中的 1984 年借片條與 2004 年配樂同意書都是虛構的遊戲道具。
- weekly-sounds.py 合成 11 段側門音效。腳步依踩到的材質切換，棘輪按轉數驅動，水滴用氣泡音與金屬振動合成。另以專案錄音庫混出 64 秒雙聲道〈校犬觀察日記〉，共 13 條雙語聲音字幕。遊戲不存取裝置的麥克風。
- service-sounds.py 製作 27 路公車的八段音效。引擎與輪胎聲跟著車身移動，氣煞和兩道摺門依停靠時間播放。投幣、雙音下車鈴和車票被風吹動的聲響分別以金屬振動、濾波雜訊與包絡合成。
- mechanisms.py 以合成器製作黃銅轉輪、解鎖、零錢抽屜、皮墊按鍵、蓋戳、繼電器、三段試音與直立琴的十八個單音。分機的雙音由 Web Audio 直接合成。音樂教室的音符也出現在地下室的錄音裡。同一套工具合成了電扇斷電和回轉、鐵櫃拉柄的回彈、保健室椅腳在磨石子地上滑動，以及鉛筆在複寫紙上的筆觸。
- 球場的穿網聲和三種單次彈跳聲由 court-sounds.py 合成。遊戲依照球的位置、速度與地面碰撞安排發聲。
- 聲音地圖的二十二段錄音共五分四十四秒，包含十七次校園收音、四段紙鶴記憶和一件館藏作品。tapes.py 將專案音效和合成的飛鳥、雨滴、鐵框、車輪、浪花等聲音編排成立體聲。未使用外部錄音。
- 四段校園廣播使用自行撰寫的普通話台詞。announcements.py 手工標註拼音，經 ONNX Runtime 離線合成、變更取樣率、限制頻寬、加入廣播失真及殘響。僅發佈輸出的錄音。語音採用 [Piper 的超文中文語音](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/chaowen/medium)，版本 zh_CN-chaowen-medium，中文資料集採 [CC0](https://github.com/OHF-Voice/voice-datasets)。此版本的基礎模型 hifi_tts_92 涉及下列署名，詳見 [Piper 商業使用清單](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md)。
- Speech synthesis training credit for pa1–pa4 and the trailer. [Hi-Fi Multi-Speaker English TTS Dataset](https://www.openslr.org/109/), Evelina Bakhturina, Vitaly Lavrukhin, Boris Ginsburg and Yang Zhang (2021). Reader 92, Cori Samuel. [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The dataset was used upstream to train the base voice. The Mandarin model was fine-tuned on Chaowen. The resulting audio was synthesized, filtered and mixed for a fictional school PA. No endorsement is implied.
- 再發佈遊戲或預告時，請保留廣播署名與授權連結。原創樂曲、音效與台詞皆為本作製作，沒有使用需要按次付費的音效庫。

## 劇情宣傳片〈另一隻耳朵〉

- 編劇、分鏡、兩個語言的字幕和剪輯為本作原創。35 段來自 0.9.8 的遊戲程式，包含操作畫面與移動攝影。錄音座、葉上雨珠、鐵皮屋頂和信紙等七個近鏡在 Blender 獨立建模、動畫和拍攝。片名字形下的倒影與水波由專案著色器繪製。特寫、片名和電影調色只用於影片。
- 林予安的國語旁白使用文字設計的合成角色。先以 [Qwen3-TTS VoiceDesign 8-bit](https://huggingface.co/mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit) 產生原始聲線，再以這段聲音和 [Base 8-bit](https://huggingface.co/mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit) 離線製作台詞。兩款模型標示為 [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)，未隨片發佈。沒有輸入真人樣本。聲線試錄與所選版本見製作表。校內廣播沿用遊戲裡的錄音及上方署名。
- 原創配樂由五個音開始。鋼琴、弦樂和打擊樂等聲部使用 [Versilian Studios Chamber Orchestra 2 Community Edition](https://versilian-studios.com/vsco-community/) 的單音與演奏錄音，按 [CC0 奉獻聲明](https://github.com/sgossner/VSCO-2-CE/tree/440300901dfe9275fd84e0b7763af1f8443ae62e)編寫新樂句。
- 預告另剪入四項 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 現場錄音，分別是 [sturmankin 的球鞋腳步](https://freesound.org/people/sturmankin/sounds/272263/)、[DSAron 的錄音機按鍵](https://freesound.org/people/DSAron/sounds/796610/)、[Malte007 的林間雨聲](https://freesound.org/people/Malte007/sounds/641871/)與 [kkenny101 的鐵皮雨聲](https://freesound.org/people/kkenny101/sounds/851476/)。經剪接、變速、等化、聲像和混響處理，與遊戲音效及新製的機械聲混錄。來源與摘要記載原始檔和作者。
- 信紙使用[辰宇落雁體 2.0 Thin](https://github.com/Chenyu-otf/chenyuluoyan_thin/tree/6e36815b0bec9f4f948298698d00b27a5f0b65c1)。工作檔附 SIL Open Font License 1.1。片名、字幕及紙張排印亦使用下列遊戲字型。

## 影像與模型

攝影社短片《讓路》的故事、紙魚、木作、燈光、21 個鏡位、字幕與動作均為本專案原創。以 Blender 模型 算圖，隨遊戲提供無聲 VP9 拷貝及 21 張工作照。未使用他人的影片或動畫。校園放映的背景參考[國家電影及視聽文化中心館藏介紹](https://fa.tfai.org.tw/fa/article/38964)，正片規格參考 [Kodak 電影底片指南](https://www.kodak.com/content/products-brochures/Film/kodak-essential-reference-guide-for-filmmakers.pdf#page=98)。Q16 是虛構機型。

狗哥的外形比例參考 [FCI 臺灣犬標準](https://www.fci.be/Nomenclature/Standards/348g05-en.pdf)。犬隻的體表、短毛、骨架、動作、校刊文字與插圖、側門及修車架全由本專案製作。

Blender 原始模型和場景程式由本專案製作。公車、票面、站牌和客運名稱均為原創。公車場景 的銘牌使用本作字型轉為網格。選單、天際線、照片與紙本物件使用九幅由 OpenAI 影像工具生成的靜態美術。 場景中的天候、海浪、移動、追逐、人物、門、列車、物品檢視與尾聲由遊戲引擎即時繪製。

四組書櫃的書脊、合作社的十六款包裝和所有標價由本專案設計，品牌與校名均屬虛構。印刷圖稿由 bindings.cjs 和 wrappers.cjs 配合下列字型繪製。

下列 PBR 材質來自 [Poly Haven](https://polyhaven.com/license)，採 [CC0](https://creativecommons.org/publicdomain/zero/1.0/)。以一千像素等級的色彩、粗糙度、OpenGL 法線貼圖搭配程序調色和遊戲燈光。

- [terrazzo_tiles](https://polyhaven.com/a/terrazzo_tiles)
- [worn_cracked_plaster](https://polyhaven.com/a/worn_cracked_plaster)
- [wood_table_worn](https://polyhaven.com/a/wood_table_worn)
- [dirty_tiles](https://polyhaven.com/a/dirty_tiles)
- [concrete_floor_worn_02](https://polyhaven.com/a/concrete_floor_worn_02)
- [concrete_wall_007](https://polyhaven.com/a/concrete_wall_007)
- [square_tiled_wall](https://polyhaven.com/a/square_tiled_wall)
- [asphalt_02](https://polyhaven.com/a/asphalt_02)
- [green_metal_rust](https://polyhaven.com/a/green_metal_rust)
- [dark_wood](https://polyhaven.com/a/dark_wood)
- [painted_plaster_wall](https://polyhaven.com/a/painted_plaster_wall)
- [forest_ground_04](https://polyhaven.com/a/forest_ground_04)
- [Leather White](https://polyhaven.com/a/leather_white) 用於公車座椅。已比對三張貼圖的檔案大小與 MD5。
- [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) 用於操場的榕樹。三張貼圖均已比對來源提供的檔案大小與 MD5。

## 字體及程式

- [Noto Serif TC](../game/assets/fonts/notoseriftc-OFL.txt)、[LXGW WenKai TC](../game/assets/fonts/lxgwwenkaitc-OFL.txt)、[Ma Shan Zheng](../game/assets/fonts/mashanzheng-OFL.txt) 均為 SIL Open Font License 1.1。取自 [Google Fonts](https://github.com/google/fonts/tree/main/ofl)，依專案需要保留字元並轉為 WOFF2。授權原文附於遊戲內。
- Three.js r180 與其擴充模組採 [MIT 授權](../game/vendor/THREE-LICENSE.txt)。Windows 版隨附 [Electron](https://github.com/electron/electron/releases/tag/v45.7.0) 的 LICENSE 與 LICENSES.chromium.html。Steam 平台選配整合採用 [steamworks.js](https://github.com/ceifa/steamworks.js) 0.4.0，獨立版未包入 Steamworks 執行檔。
- 其餘原創內容未另外授予再發行或商業轉售授權。第三方作品仍按各自授權條款使用。

## 午間點播

芷寧說話和同學的笑聲使用 [Qwen3-TTS VoiceDesign 8-bit](https://huggingface.co/mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit) 離線合成。角色聲線由文字設計，只隨遊戲散布混音後的錄音。
