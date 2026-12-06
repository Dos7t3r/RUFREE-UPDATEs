# RUFREE 更新动态 · Updates

RUFREE 面向用户的公开版本说明。

Public, user-facing release notes for RUFREE.

仅展示已审核的公开更新；不代表线上部署状态。

Reviewed public updates only; this is not a live deployment status.

最新公开版本 · Latest public version: **0.2.1**

机器可读记录 · Machine-readable feed: [updates.json](updates.json)

## 0.2.1 · 2026-12-06

### 课程主页、成绩计算、勋章墙与全平台客户端升级

- 课程主页与成绩计算器：每门课现已拥有独立主页，集中展示成绩、日期、大纲与课程通知，支持本学期 GPA 估算与成绩模拟；成绩计划支持重复考核拆分、M 次取最好 N 次和单项及格线，并提供一键满分与输入提示；考后今日页会引导录分，课程页新增课程评价。
- 官方期末考试与信息核实：接入 UTM 教务处官方期末考试安排，重设计网页端考试日历，并与个人编辑和课程公告按来源优先级统一整合；尚未核实的考试时间、教室和作业日期会显示问号提示；支持隐藏好友可见的考场信息，并可忽略误提取的大纲日期。
- 今日页与校历改版：网页端今日页重新设计，分为动态抬头、待办提醒与好友面板，文案更精炼；考试打气取消次数限制，并在考试日汇总来自好友的打气数量；校历页全新改版，订阅日历可选包含校历日期，全天事件导出更贴合系统日历。
- 课表截图与 PDF 导入：识别结果改用全新的并排复核界面，可对照原图编辑并选择学期起止日期，识别更快且失败时自动重试；新手引导与 AI 助手共享同一导入流程，改善了多语言课程名与中文周次识别，并新增多所加拿大高校的基础适配。
- AI 助手升级：网页端助手采用全新单栏与桌面宽屏布局，配备流动标志、步骤清单与深度思考开关；现可查询学校官方课程目录、往期选课记录与整学期课表概览，按所在校区识别课程代码，回答语言跟随提问并在回复保存失败时明确提醒。
- 学期回顾与勋章墙：学期回顾改由服务端统一结算并重设计画面，新增补算往期学期回顾功能；推出珐琅质感勋章墙，最多可佩戴 3 枚勋章在个人主页、名片与好友页展示，并可查看好友成就与解锁时间；团队成员名称旁新增「官方」标识。
- 聊天与贴纸：支持 2 分钟内撤回自己发出的消息，以及单选或多选「仅对我删除」，隐藏消息不会出现在会话预览、未读数和搜索结果中；新增消息多选复制、逐条转发与含照片的合并转发；表情广场增设官方分区，支持单独收藏包内贴纸与批量上传贴纸。
- RUFREE 码与 Apple 登录：推出动态粒子「RUFREE 码」扫码登录，已登录手机可一键批准网页端或桌面端登录，好友邀请码同步换上同款视觉；网页端与客户端支持通过 Apple 登录及账号绑定合并，并在消息页新增异常登录安全提醒与可选登录动效。
- 壁纸库与文件管理：新增官方预设壁纸库，提供浅色深色自适应壁纸、使用前预览、作者署名与 HDR 标识；个人主页支持跨学期课程查看，好友课表支持限时查看；设置页新增文件管理，可集中预览和清理资料库、AI 与聊天附件。
- 自习室改进：进入自习室时默认静音，点击后再开启声音；移动端锁屏或切到后台时可持续保座计时；画中画迷你窗口支持自适应尺寸与任务进度内环，并补充跨时区时钟显示。
- iPhone 与 Apple Watch：RUFREE iPhone 版已正式上架 App Store（暂未上架中国大陆地区）；iPhone 聊天推送改为每条消息独立横幅并附带发送者头像，App 角标按未读消息数显示；灵动岛按上课阶段自动切换内容；Apple Watch 伴侣应用与表盘小组件重设计，支持直接回应邀约通知。
- macOS 2.1 与轻量版：macOS 客户端全面采用 Apple 公证签名；最新 2.1.3 提供通用安装程序与紧凑轻量版（应用内可随时切换稳定版与轻量版），新增 8 种待机屏幕画面、全局快捷键与截图标注工具、默认开启的开机自启、新版成绩计算器、自习室、勋章墙与消息撤回。
- Windows 轻量版 0.2.0：Windows 客户端重做为轻量版，整合课表、消息、独立聊天窗口、原生扫码登录与系统托盘通知，内置全局快捷键和多屏截图工具（支持标注、钉图、取字、长截图与可选翻译），同时提供安装版与免安装版。
- Android 核心功能补齐：连续升级带来 Google 与 Apple 登录、原生 RUFREE 码扫描、重做的周视图与今日页日出日落天幕、课程主页与成绩计算器、自习室与离线白噪音、床头常亮待机、系统日历同步、勋章墙、聊天背景与独立更新日志页。
- Android 1.4.4 体验打磨：新增通知栏直接回复与标为已读、单设备推送开关与分类通知渠道、点击推送直达详情、聊天拍照与草稿保存、会话置顶与滑动手势、无边框图片消息、同课同学与设置页重做，并缩小安装包体积约三分之一且加快冷启动。
- 隐私、安全与稳定性：新增聊天拉黑用户与不当内容举报，Apple 客户端支持自助删除账号；网页端退出登录仅结束当前浏览器会话；更新隐私政策与使用条款以说明活跃记录、AI 处理与不当内容规范，接入匿名崩溃与错误上报，并压缩界面图标以加快首屏加载。

### Course pages, grade calculator, badge wall and multi-platform client upgrades

- Course pages and grade calculator: Each course now has its own page uniting grades, dates, syllabi and notices, with term GPA estimates and grade simulation. Plans support split assessments, best N of M and must-pass rules, one-tap full marks and score hints. Today follows up after exams to record marks, and courses support ratings.
- Official finals and verification marks: Official UTM Registrar final exam schedules now join personal edits and course notices in a redesigned web exam calendar with clear source priority. Unverified exam times, rooms and coursework dates show a question-mark hint. You can hide your exam room from friends and ignore wrongly extracted dates.
- Redesigned Today and academic calendar: The web Today page is rebuilt with a calmer header, needs-you cards and a friends panel. Exam cheers no longer have a tap limit and show an exam-day summary by friend. The academic calendar page is redesigned, subscribed feeds can include official academic dates, and all-day exports behave cleanly.
- Timetable screenshot and PDF import: Recognition now opens in a side-by-side review screen with term start and end dates, faster parsing and automatic retry on failure. Onboarding and the assistant share the same import flow, with better multi-script course names, Chinese week handling and basic support for more Canadian universities.
- AI assistant upgrade: The web assistant features a new single-column and desktop layout with a flowing mark, step checklist and deep-thinking toggle. It can now look up official university calendars, past-term course history and whole-term schedule overviews, match short course codes to your campus, reply in your language and warn if saving fails.
- Semester recap and badge wall: Semester recaps are now calculated on the server with redesigned story scenes, plus a late recap option from an uploaded timetable. Collect enamel-style badges on your badge wall, wear up to three on profiles and cards, and view friends' achievements with unlock dates. Team members now carry an official badge.
- Chat and stickers: Recall your own messages within two minutes or delete messages just for yourself, keeping them out of previews, unread counts and search. Multi-select adds copy, single forwarding and merged chat records with photos. The sticker plaza adds an official section, single-sticker saving from packs and multi-upload.
- RUFREE code and Apple sign-in: Sign in on web or desktop by scanning an animated particle RUFREE code from a signed-in phone, with matching art for friend invite codes. Sign in with Apple and account linking are now available across web and apps, alongside unusual sign-in security notices in Messages and selectable sign-in animations.
- Wallpaper library and file manager: Browse a curated preset wallpaper library with light and dark adaptive pairs, previews, artist credits and HDR badges. Profiles support multi-term course views and timed friend timetable reveals. Settings adds a file manager to preview or remove library, AI and chat attachments.
- Study room refinements: Study rooms now open muted until you enable sound, and mobile sessions keep counting while locked or in the background. The picture-in-picture mini window adapts its size with a segmented task ring, alongside cross-timezone clock support.
- iPhone and Apple Watch: RUFREE for iPhone is now on the App Store (not yet in mainland China). Chat notifications appear as separate banners with sender avatars and badge counts reflect unread messages. Dynamic Island now switches views by class phase, and the Apple Watch companion app and complications are redesigned with direct invitation actions.
- macOS 2.1 and Lite edition: macOS builds are now notarized by Apple. Version 2.1.3 brings a universal installer and a compact Lite edition you can switch to from the menu, adding eight Standby faces, global shortcuts and screenshot annotation tools, launch at login, the new grade calculator, study rooms, badge wall and message recall.
- Windows Lite 0.2.0: The Windows client is rebuilt as RUFREE Lite 0.2.0 with timetables, messaging, standalone chat windows, native QR sign-in and tray notifications, plus global shortcuts and a multi-screen capture tool with annotations, pinning, text extraction, scrolling capture and optional translation, in installer and portable builds.
- Android core parity: Releases through 1.4 add Google and Apple sign-in, native RUFREE code scanning, a redesigned week view and sunrise-to-sunset Today sky, course pages and grade calculator, study rooms with offline ambient sound, bedside Standby mode, native calendar sync, the badge wall, chat wallpapers and a dedicated release notes screen.
- Android 1.4.4 polish: Added inline notification replies and mark-as-read, per-device push switches and notification channels, tapping pushes to open details, in-chat camera and message drafts, pinned chats and swipe gestures, borderless photo messages, redesigned classmates and settings screens, plus a smaller APK and faster cold start.
- Privacy, safety and reliability: Block users or report objectionable messages, and delete your account directly from the Apple apps. Web sign-out now ends only the current browser session. Privacy and terms notices cover basic activity records, AI processing and abuse rules, anonymous crash and error reporting aid fixes, and lighter logos speed up loads.

## 0.2.0 · 2026-11-13

### 自习室、考试提醒与日历新卡片

- 自习室：可以创建或加入自习室，实时看到谁在一起学习；房间里有聊天、计时和自习报告，并带 AI 点评。「我的自习足迹」汇总你的累计时长和里程碑。
- 自习室音乐与迷你窗口：房间支持点歌歌单，可以从 Spotify 或 Apple Music 导入歌曲，歌词逐句同步；媒体键可直接控制，还有画中画迷你窗口，切到别的页面也能继续看房间。
- 生态缸（测试）：自习座位新增可选的「生态缸」视图，默认座位视图不变。
- 好友考试打气：可以为好友自己的考试打气，不再局限于共同考试；考试周的今日页会优先展示考试，并有可选的考试日推送提醒。
- 考试改期提醒：当课程公告把考试改到另一天时会提醒你，并显示考试信息的来源；同课同学的考试也会一并列出。
- 日历卡片与分道：所有类型的事件使用同一套卡片布局，文字整行显示而不是被截断；课程重叠时按人分道，每节课保持完整；回到今天只滚动一次。
- 重要日期：各课程的截止日期合并为重要日期，并有「今天截止」的提示；报名截止来自官方日期，日期栏标签更安静。
- 日历导出：导出对话框改为 Glacier 风格，推荐订阅链接放在首位，一次性文件折叠在下方；订阅链接最多 5 个，撤销即删除。
- 表情广场：可以在表情广场浏览并添加已审核的贴纸包；长按聊天里的贴纸即可查看并添加整包；贴纸选择器打开更快。
- 聊天中的自习室与链接：聊天里可以发送自习室卡片，粘贴自习室链接会自动变成卡片，视频链接也有预览。
- 好友邀请链接：可以生成好友邀请链接，对方打开全新设计的邀请页即可加好友，页面支持中英文切换。
- AI 助手：助手思考时显示极光环动效和实时状态；可以直接问「我有哪些好友」，检索更可靠，确认事项后日历会立即刷新。
- 工具中心：所有工具集中在一个分组列表里，并显示实时状态；同课同学页面重新设计，网页标题也更清晰。
- Android 通知：Android 现在可以通过系统推送接收全部类型的通知，不再只有聊天消息。
- 隐私说明：隐私说明新增了聊天内容、管理员访问记录和 AI 内容审核的披露。

### Study rooms, exam alerts and new calendar cards

- Study rooms: Create or join a study room and see who is studying with you in real time. Rooms have chat, a timer and study reports with AI review, and My study trail shows your totals and milestones.
- Room music and mini window: Rooms have song playlists, imports from Spotify or Apple Music and synced lyrics. Media keys control playback, and a picture-in-picture mini window keeps the room visible while you work elsewhere.
- Terrarium (beta): An optional Terrarium view for study seats, as a beta. The default seat view is unchanged.
- Cheering friends on exams: You can cheer a friend on their own exam, not only a shared one. In exam week the Today page leads with exams, and an optional exam day push reminder is available.
- Exam change alerts: You are alerted when a course announcement moves an exam to another day, with the source of each exam shown. Classmates' exams for the same course are listed together.
- Calendar cards and lanes: Every event type shares one card layout with whole lines instead of cut text. Overlapping classes get per-person lanes so each stays whole, and Jump to today scrolls once.
- Important dates: Deadlines across courses merge into important dates with due today wording. Registration deadlines come from official dates, and the day header tag is quieter.
- Calendar export: The export dialog now follows the Glacier look, with the recommended live feed first and the one-time file folded below. At most 5 live feeds, and revoking one deletes it.
- Sticker plaza: Browse and add approved sticker packs in the sticker plaza. Long press a sticker in chat to view and add its whole pack, and the sticker picker opens faster.
- Study room and link cards in chat: Send a study room card from the composer, and pasted study room links turn into cards. Video links get a preview.
- Friend invite links: Create a friend invite link. The recipient opens a redesigned invite page to add you, with a Chinese and English switch.
- AI assistant: The assistant shows an aurora ring and live status while thinking. You can ask who your friends are, retrieval is more reliable, and the calendar refreshes right after you confirm items.
- Tools hub: All tools live in one grouped list with live status. The classmates page is redesigned and browser tab titles are clearer.
- Android notifications: Android now receives every kind of system notification, not just chat messages.
- Privacy notice: The privacy notice now discloses chat content, audited administrator access and AI content moderation.

## 0.1.3-beta38 · 2026-10-31

### Android 消息与贴纸更新汇总

- Android 消息：新增私聊、群聊和课程房，支持未读数、搜索、回复、编辑、删除，以及图片和文件。
- 后台通知：Android 在后台也能接收聊天系统通知，点击后打开对应会话；支持单个会话静音。
- Android 1.2.0：旧版安装时如提示签名不匹配，需要卸载后重装一次；之后的版本可直接更新。
- 自定义贴纸：支持上传、裁剪、发送和收藏贴纸，动图也可保留动画；贴纸会经过内容审核。
- Telegram 贴纸：支持导入贴纸包，也可一次导入多个包，并查看每个包的进度；已添加的包会自动跳过。
- 贴纸面板：新增贴纸包图标导航，点击即可跳转；贴纸消息的时间显示更清楚。
- 贴纸性能：贴纸接近屏幕时才加载、可见时才播放；面板优先显示缓存，改善大量动图时的打开与滚动体验。

### Android Messages and sticker updates

- Android Messages: Direct chats, groups and course rooms now support unread counts, search, replies, editing, deletion, photos and files.
- Background notifications: Android receives chat system notifications in the background. Tap to open the conversation, with per-chat mute controls.
- Android 1.2.0: If upgrading from an older app reports a signature mismatch, uninstall and reinstall once. Later versions can update in place.
- Custom stickers: Upload, crop, send and save stickers, including animated images. Stickers undergo content review.
- Telegram stickers: Import a sticker pack or several packs together, with progress for each pack. Packs already added are skipped.
- Sticker picker: Pack icons let you jump between packs, and sticker message timestamps are easier to read.
- Sticker performance: Stickers load near the screen and play while visible. The picker opens from its cache for smoother loading and scrolling with many animations.

## 0.1.3-beta37 · 2026-10-16

### 日历改版、壁纸与今日简报

- 日历改版：网页版日历的顶部和工具栏重新设计，手机上更紧凑；全天事件单独一行显示，不再让你整天显示忙碌。
- 壁纸：日历和今日页可以设置壁纸，可以选 Glacier 预设，也可以用自己的照片，背景清晰度可以调节，多台设备之间同步。
- 今日简报：AI 今日简报重新设计，更贴近当天的课程和安排；今日页恢复校园相遇，并按日历遮罩显示。
- 提醒更准确：全天事件不再误发上课提醒；同一门课的小幅或个人调整不再反复发送日程更新通知。
- 助手：手机上的布局更紧凑，来源合并显示，对话会自动取标题，支持拖放文件；回答时可以折叠展开思考过程。
- 课表截图：在助手里上传 ACORN 课表截图，可以直接导入课程，并自动填入日期。
- 资料库：课程总览加上课程详情分页；考试时间可以从每门课的 Quercus 通知中读取；可以和同学分享 Quercus 课程订阅。
- 考试日期：通知里公布的考试会替换课表中的对应时段，错误年份的大纲日期不再使用。
- 学期回顾：新增学期成就、故事页和成就墙，并可以分享回顾卡片。
- 个人资料：官方课程卡片和日程洞察已恢复显示。
- 页面切换更流畅：切换页面时先显示骨架屏，回到之前的页面时保留你的状态，不必重新加载。
- 下载与更新：下载页会按你的设备推荐版本；Windows 0.1.4 可以自动检查、下载并安装更新；Mac 应用可以在应用内更新；Android 应用可以检查新版本。
- Apple Watch：新增圆形倒计时表盘小组件，以及两页式手表应用。
- 小组件与平板：iPhone、iPad 和 Mac 都有大号日历小组件；iPad 顶部标签改为胶囊样式；Android 补齐了全部桌面小组件。
- Mac 应用：侧栏、表格和偏好设置页面重新设计，更接近网页版。
- 头像：点击头像可以放大查看。
- 网站：首页标题改为打字机效果，更新日志区块更简洁，关于页面换成新设计；公开页面可以被搜索引擎收录。
- 服务状态：新增公开的服务状态页，可以查看 RUFREE 当前是否正常运行。
- 修复：首页标题加载后跳动、窄屏下日历按钮被遮挡、输入框被键盘挡住、纯文字大纲无法删除，以及 Mac 上 Tab 键无法在登录框之间切换的问题都已修好。

### A new calendar, wallpapers and a rebuilt Today brief

- Calendar redesign: The web calendar header and toolbar are redesigned and more compact on phones. All-day events have their own row and no longer mark you busy all day.
- Wallpapers: The calendar and Today pages can use a Glacier preset or your own photo, with adjustable background sharpness. They sync across your devices.
- Today brief: The AI daily brief has been rebuilt around your classes and plans for the day. Campus encounters are back on Today, hidden behind your calendar.
- Fewer false reminders: All-day items no longer trigger class reminders, and small or personal schedule changes no longer send repeated update notifications.
- Assistant: A more compact phone layout, merged sources, automatic conversation titles, drag-and-drop uploads, and a collapsible view of its thinking.
- Timetable screenshots: Upload an ACORN timetable screenshot in the assistant to import your courses, with dates filled in automatically.
- Library: A course overview with tabbed course pages. Exam times are read from each course’s Quercus announcements, and you can share Quercus course feeds with classmates.
- Exam dates: An exam announced in a notice replaces its timetable slot, and syllabus dates from the wrong year are no longer used.
- Semester recap: Achievements, a story page and an achievement wall, plus a card you can share.
- Your profile shows official course cards and schedule insights again.
- Smoother navigation: Pages show placeholders while they load, and each page keeps its state when you switch away and back.
- Downloads and updates: The download page suggests the right version for your device. Windows 0.1.4 can check, download and install updates; the Mac app updates from inside the app; the Android app checks for new versions.
- Apple Watch: A circular countdown complication and a two-page watch app.
- Widgets and tablets: A large calendar widget for iPhone, iPad and Mac, a capsule tab bar on iPad, and full home screen widget parity on Android.
- Mac app: The sidebar, tables and preference pages are redesigned to match the web app.
- Profile pictures: Tap a profile picture to view it larger.
- Website: A typing headline on the home page, a simpler updates section, a new About page design, and public pages that search engines can index.
- Service status: A public status page shows whether RUFREE is running normally.
- Fixes: The home title no longer jumps after loading, calendar buttons stay visible on narrow screens, inputs are no longer covered by the keyboard, text-only syllabi can be deleted, and Tab moves between sign-in fields on Mac.

## 0.1.3-beta36 · 2026-10-11

### 新网址、全新登录与团队页面

- 新网址：官网和网页版搬到了新的网址，旧地址打开时会自动跳过去，账号和数据都不变。
- 全新登录页：密码登录、验证码登录、找回密码和注册共用同一组输入框，切换时不用重新填写。验证码改成一格一位，输入时有动画，输错会提示并清空，输对自动登录。
- 用验证码找回密码：忘记密码时，输入邮件里的验证码就能设置新密码；也可以直接点邮件里的按钮，在任何浏览器或设备上都能打开。
- 关于我们：新增「关于我们」页面，介绍 RUFREE 的由来和团队成员。
- 更安全的登录：登录、验证码、找回密码和注册加入了 Cloudflare 人机验证，平时自动完成，只有可疑时才需要点一下。
- 公告支持排版：RUFREE 的公告可以带副标题，正文支持小标题、列表、加粗和链接，邮件里也保持同样的排版。
- 首页登录提示：已登录时，首页顶部会滑下一张提示卡，倒计时后进入你的日历；鼠标停在上面可以暂停，也可以关掉留在首页。
- 找回密码邮件的按钮：找回密码邮件里的「继续操作」会打开一个出错的地址，现在可以正常打开。
- 退出登录：点「退出登录」有时会进入登录修复页面，现在会正常退出。
- 未注册的邮箱：用未注册的邮箱请求验证码时，会提示还没有注册，并可以直接用这个邮箱注册，不再显示「仅限邀请注册」。
- 头像显示：换新网址后头像无法显示的问题已经修好。
- 第三方登录和桌面快捷方式：素颜第三方登录和已安装的网页快捷方式会跳到错误地址的问题已经修好。

### A new address, a new sign-in, and the team page

- New address: The website and web app moved to a new address. Old addresses forward to the new one; your account and data stay the same.
- A new sign-in page: Password, email code, password reset and sign-up share one set of fields, so switching keeps what you typed. Codes go into one box per digit with a small animation; a wrong code shakes and clears, a right one signs you in.
- Reset your password with a code: Forgot your password? Enter the code from the email and choose a new one, or press the email's button, which now works in any browser or on any device.
- About us: A new About page tells how RUFREE started and introduces the people behind it.
- Safer sign-in: Sign-in, email codes, password reset and sign-up are protected by Cloudflare's bot check. It runs on its own and asks for a click only when something looks off.
- Formatted announcements: RUFREE announcements can have a subtitle, and their text can use headings, lists, bold and links, in the app and in email.
- Signed-in prompt on the home page: When you are signed in, a card slides down at the top of the home page and opens your calendar after a countdown. Hover to pause it, or close it to stay.
- The reset email's button: The Continue button in password reset emails opened a broken address; it now works.
- Signing out: Signing out sometimes opened the session repair page; it now just signs you out.
- Unregistered email addresses: Asking for a code with an address that has no account now says so and offers to sign up with it, instead of saying registration is invite-only.
- Profile pictures: Profile pictures that stopped showing after the address change are back.
- Third-party sign-in and installed shortcuts: Suyan third-party sign-in and installed web shortcuts no longer jump to a wrong address.

## 0.1.3-beta35 · 2026-10-11

### 通知详情、全新邮件与日历定位

- 通知详情：每条通知都能打开详情页，显示发送者、时间、完整内容、课程、时间和地点，以及下一步可以做什么。
- 跳到日历里的那节课：考试、截止和上课提醒都可以「在日历中查看」，日历会打开那一周并高亮那节课。
- 全新邮件设计：所有 RUFREE 邮件（包括登录验证码）换上冰川风格的新设计，按钮直接打开对应的通知，时间按你所在的时区显示。
- 公告跟随界面语言：公告会显示与你界面语言一致的版本，并注明是否来自 RUFREE 团队。
- 提醒邮件的时间：考试和截止提醒邮件之前显示的是世界协调时间，现在显示你的本地时间。
- 退出登录可能卡住：连续两次退出登录不会再跳到一个打不开的页面。
- 小窗口下的日历顶部：周标题保持一行显示，空间不够时按钮会收成图标。
- 英文上课提醒：下节课、出发、一起上课和换楼提醒补上了英文文案。

### Notification details, new emails, jump to the class

- Notification details: Every notification opens to a page with who sent it, when, the full message, the course, time and place, and the next step.
- Jump to the class: Exam, deadline and class reminders have Show in calendar: the calendar opens that week and highlights the class.
- New email design: All RUFREE emails, including sign-in codes, use the new Glacier design. Their button opens the notification itself, and times are shown in your time zone.
- Announcements in your language: Announcements show the version in your interface language and say whether they come from the RUFREE team.
- Reminder times in emails: Exam and deadline emails showed universal time instead of your local time.
- Signing out could hang: Signing out twice in a row no longer leads to a page that never loads.
- Calendar header on smaller windows: The week title stays on one line, and the buttons fold into icons when space runs short.
- English class reminders: Next class, time to leave, shared class and tight transfer reminders now have English text.

## 0.1.3-beta34 · 2026-10-10

### .de 与 .ca 合并，冰川界面上线

- .de 与 .ca 合并：两边的账号、课表、好友、群组和通知合并到同一套服务。两边都注册过的同一邮箱保留 .de 账号，并补上在 .ca 新增的内容。合并后需要重新登录一次；开启过设备推送的用户，请在设置中重新开启。
- 冰川界面：全新的玻璃质感界面成为默认，仍可在「设置 › 界面风格」切回经典。
- 各平台测试版客户端：官网下载按钮会自动匹配你的设备（Windows、Mac 或 Android 测试版），菜单里可以选择其他版本；iPhone App 即将上架 App Store。
- 猫猫 App 图标：选择猫猫 Logo 样式后，主屏幕、程序坞和标签页图标也会一起换成猫猫。
- .ca 官网入口：.ca 的地址现在显示同一个官网，网页版统一使用 .de 的应用地址；已安装的 App 继续可用。
- 已登录时先提示再进入：官网检测到你已登录时，会先提示并在倒计时后进入日历，也可以选择留在官网。
- 在 App 中更换头像：无论 App 连接哪个服务器地址，都可以正常更换头像。
- 外观选择被重置：选择经典界面或猫猫 Logo 后，刷新不会再被改回默认。

### One RUFREE: .de and .ca merged, Glacier arrives

- .de and .ca merged: Accounts, schedules, friends, groups and notifications from both sides are in one service. Where the same email was used on both, the .de account is kept and what was added on .ca is brought over. Sign in once more; if you had device notifications on, turn them on again in Settings.
- Glacier interface: A new glass interface is the default. Classic stays available under Settings › Interface style.
- Beta clients for every platform: The website’s download button picks the right beta for your device (Windows, Mac or Android), with every version in its menu. The iPhone app is coming to the App Store.
- Neko app icon: Choosing the Neko logo style also switches the Home Screen, Dock and tab icon.
- .ca shows the website: the .ca address now shows the same website, and the web app uses the .de app address. Installed apps keep working.
- Signed-in visitors are told first: When the website sees you are signed in, it says so and opens your calendar after a short countdown, or lets you stay.
- Changing avatars from the app: Avatar changes from the apps work on every server address.
- Saved appearance choices: Classic interface and Neko logo choices no longer revert to the default after a reload.

## 0.1.3-beta23 · 2026-09-29

### 课程资料直达 Assistant

- 课程资料入口可直接开始大纲分析，同时保留先选课程再上传和文档审核的操作。
- 上传的课程资料可以继续在 Assistant 中讨论，无需重复上传。

### Materials opens in Assistant

- Start syllabus analysis directly from Materials, with course-first upload and document review still available.
- Continue discussing uploaded course materials in Assistant without uploading them again.

## 0.1.3-beta22 · 2026-09-28

### 移动端顶栏与导航反馈改进

- 窄屏日历控件可以自动换行，避免按钮被裁切。
- 切换页面时显示渐进加载提示，并在目标页面准备完成后结束。

### Mobile header and navigation improvements

- Calendar controls wrap on narrow screens so buttons remain visible.
- Page navigation shows loading progress until the destination is ready.

## 0.1.3-beta21 · 2026-09-28

### 为课表留出更多空间

- 周视图概览和移动端好友状态默认收起，需要时可展开。
- 日期标题更紧凑，让同一屏可以显示更多课表内容。

### More room for the calendar

- The week overview and mobile friend status start collapsed and can be expanded when needed.
- Compact date headings leave more room for the timetable.
