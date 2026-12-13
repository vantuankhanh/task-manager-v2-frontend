// The text of the personal data notice, in Vietnamese and English (ADR-020
// of VTK IAM). Every statement here has to stay true of the backend: the
// employee, task, message and iam_ended_session tables, the invitation sent
// through Mailtrap, and the anonymization on the IAM's account deletion or
// consent withdrawal notice (back-end src/services/iam.js,
// forgetDeletedAccount). Change the text and privacyNoticeVersion together.

export type PrivacyNoticeLanguage = "vi" | "en";

export interface PrivacyNoticeSummaryLine {
  label: string;
  text: string;
}

export interface PrivacyNoticeSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export interface PrivacyNoticeContent {
  title: string;
  versionLabel: string;
  otherLanguageLabel: string;
  introduction: string;
  summaryHeading: string;
  summaryLines: PrivacyNoticeSummaryLine[];
  sections: PrivacyNoticeSection[];
  sharedPartsHeading: string;
  sharedPartsText: string;
  iamNoticeLinkLabel: string;
  backToApplicationLabel: string;
}

const vietnameseContent: PrivacyNoticeContent = {
  title: "Thông báo xử lý dữ liệu cá nhân của Task Manager",
  versionLabel: "Phiên bản",
  otherLanguageLabel: "English",
  introduction:
    "Task Manager (taskmanager.vantuankhanh.com) là ứng dụng giao việc và trò chuyện trong nhóm. Bạn đăng nhập bằng tài khoản VTK IAM. Thông báo này chỉ nói về dữ liệu riêng của Task Manager; dữ liệu tài khoản (email, mật khẩu, các phiên đăng nhập) do VTK IAM giữ và được nêu trong thông báo của VTK IAM. Cùng một người chịu trách nhiệm cho cả hai.",
  summaryHeading: "Tóm tắt",
  summaryLines: [
    {
      label: "Dữ liệu",
      text: "Họ tên, email, số điện thoại, địa chỉ và vai trò của bạn trong nhóm; các công việc được giao cho bạn; tin nhắn bạn gửi và nhận trong ứng dụng.",
    },
    {
      label: "Mục đích",
      text: "Giao và theo dõi công việc, trò chuyện giữa các thành viên, gửi thư mời khi bạn được thêm vào nhóm.",
    },
    {
      label: "Bên nhận",
      text: "Các thành viên khác trong nhóm; Mailtrap (dịch vụ gửi email, Hoa Kỳ) nhận email của bạn để gửi thư mời; Cloudflare, Inc. (Hoa Kỳ) chuyển mọi truy cập; bản sao lưu đã mã hóa lưu trên Cloudflare R2, vị trí lưu do Cloudflare chọn.",
    },
    {
      label: "Thời hạn lưu",
      text: "Tới khi bạn rút lại đồng ý hoặc xóa tài khoản. Khi đó hồ sơ của bạn được ẩn danh, còn công việc và tin nhắn được giữ lại cho nhóm.",
    },
    {
      label: "Cách xóa",
      text: "Rút lại đồng ý với Task Manager ở trang tài khoản VTK IAM, hoặc xóa tài khoản VTK IAM. Muốn xóa cả công việc và tin nhắn, hãy nhờ chủ nhóm xóa bạn khỏi nhóm.",
    },
  ],
  sections: [
    {
      id: "privacy-data",
      heading: "1. Dữ liệu được lưu",
      items: [
        "Hồ sơ thành viên: họ tên, email, số điện thoại, địa chỉ (có thể để trống), vai trò (chủ nhóm hoặc thành viên), trạng thái (đang dùng hoặc đã tắt) và thời điểm tạo hoặc sửa gần nhất. Chủ nhóm nhập các thông tin này khi thêm bạn; bạn có thể tự sửa họ tên, số điện thoại và địa chỉ của mình.",
        "Liên kết với VTK IAM: mã tài khoản VTK IAM của bạn, mã phiên đăng nhập gần nhất và thời điểm ứng dụng hỏi lại VTK IAM email đã xác minh của bạn (mỗi phiên đăng nhập một lần, cách nhau ít nhất 15 phút), để email ở đây luôn khớp với email ở VTK IAM.",
        "Công việc: nội dung do chủ nhóm viết, ngày bắt đầu và kết thúc, trạng thái, người sửa gần nhất.",
        "Tin nhắn: nội dung, người gửi, người nhận và thời điểm gửi. Tin nhắn được lưu dạng văn bản trong cơ sở dữ liệu, không mã hóa đầu cuối.",
        "Phiên đã kết thúc: khi bạn đăng xuất hoặc bị khóa ở VTK IAM, ứng dụng ghi mã phiên, mã tài khoản VTK IAM và thời điểm, để từ chối phiên đó ngay.",
        "Nhật ký máy chủ: phương thức, đường dẫn, mã trả về và thời gian xử lý của từng yêu cầu (không ghi phần query của các trang đăng nhập), thông điệp của từng lần trả lời, các lỗi, mã nhân viên hoặc mã tài khoản VTK IAM trong một số dòng (khi mở hoặc đóng kết nối trò chuyện, khi nhận thông báo xóa tài khoản). Nhật ký của ứng dụng không ghi email, họ tên và địa chỉ IP; nhật ký truy cập của máy chủ web nginx ghi địa chỉ IP, thời điểm, đường dẫn và trình duyệt.",
      ],
      paragraphs: [
        "Ứng dụng không lưu mật khẩu, ảnh, ngày sinh hay địa chỉ IP (ngoài nhật ký truy cập của máy chủ web nêu trên), và không nhận tệp tải lên. Nội dung công việc và tin nhắn là văn bản tự do: đừng viết vào đó dữ liệu nhạy cảm của bạn hay của người khác.",
      ],
    },
    {
      id: "privacy-purposes",
      heading: "2. Mục đích",
      items: [
        "Giao việc cho thành viên và theo dõi trạng thái công việc.",
        "Trò chuyện giữa các thành viên trong nhóm.",
        "Gửi một thư mời tới email của bạn khi chủ nhóm thêm bạn, để bạn đăng nhập bằng đúng email đó.",
        "Nhận ra bạn khi bạn đăng nhập bằng VTK IAM, và từ chối ngay một phiên đã kết thúc.",
      ],
    },
    {
      id: "privacy-recipients",
      heading: "3. Ai thấy và ai nhận dữ liệu",
      items: [
        "Trong nhóm: mọi thành viên đã đăng nhập đọc được danh sách thành viên (họ tên, email, số điện thoại, địa chỉ, vai trò, trạng thái); màn hình trò chuyện hiện họ tên và email. Chủ nhóm xem và sửa mọi công việc; thành viên xem công việc của mình. Một tin nhắn chỉ hai người trong cuộc trò chuyện đọc được trong ứng dụng.",
        "VTK IAM (cùng người chịu trách nhiệm): ứng dụng gửi token đăng nhập của bạn tới VTK IAM để hỏi email đã xác minh. Mỗi lần bạn mở ứng dụng hoặc quay lại thẻ, ứng dụng cũng hỏi VTK IAM các phiên bản thông báo bạn đã đồng ý; khi bạn bấm \"Got it\", VTK IAM ghi lại sự đồng ý đó. VTK IAM báo cho ứng dụng khi phiên của bạn kết thúc, khi bạn rút lại đồng ý và khi tài khoản bị xóa.",
        "Mailtrap (dịch vụ gửi email, Hoa Kỳ): khi chủ nhóm thêm bạn, ứng dụng gửi qua Mailtrap một thư mời tới email của bạn. Mailtrap nhận địa chỉ email đó và nội dung thư, gồm chính địa chỉ email đó và địa chỉ của ứng dụng. Ứng dụng không gửi thư nào khác.",
        "Cloudflare, Inc. (Hoa Kỳ): mọi truy cập tới trang và API của ứng dụng đi qua Cloudflare, nên Cloudflare thấy địa chỉ IP, trình duyệt và các yêu cầu bạn gửi. Bản sao lưu đã mã hóa của cơ sở dữ liệu lưu trên Cloudflare R2, vị trí lưu do Cloudflare chọn.",
      ],
      paragraphs: [
        "Dữ liệu được lưu trên máy chủ tại Việt Nam. Mailtrap và Cloudflare ở nước ngoài, nên phần dữ liệu nêu ở từng bên được chuyển ra nước ngoài khi các dịch vụ đó được dùng. Ứng dụng không có quảng cáo, không có công cụ phân tích hành vi và không bán dữ liệu.",
      ],
    },
    {
      id: "privacy-retention",
      heading: "4. Thời gian lưu và việc xóa",
      items: [
        "Dữ liệu được giữ tới khi bạn rút lại đồng ý với Task Manager hoặc xóa tài khoản VTK IAM. VTK IAM báo cho ứng dụng trong lần chạy hằng ngày kế tiếp (23:30), thường trong vòng một ngày: sau khi bạn rút lại đồng ý, hoặc khi tài khoản bị xóa sau 14 ngày chờ của VTK IAM.",
        "Khi nhận thông báo, ứng dụng ẩn danh hồ sơ của bạn: họ tên thành \"Deleted account\", email và số điện thoại thành giá trị giả, địa chỉ bị xóa, liên kết với VTK IAM bị bỏ và hồ sơ bị tắt. Các phiên đã kết thúc của bạn bị xóa.",
        "Công việc và tin nhắn được giữ lại cho nhóm, gắn với hồ sơ đã ẩn danh. Nội dung không bị sửa, nên những gì bạn hoặc người khác đã viết vẫn còn.",
        "Muốn xóa cả công việc và tin nhắn của bạn, hãy nhờ chủ nhóm xóa bạn khỏi nhóm: xóa hẳn một hồ sơ thành viên thì công việc và tin nhắn của người đó bị xóa theo. Bạn cũng có thể gửi yêu cầu theo thông báo của VTK IAM.",
        "Sau khi rút lại đồng ý, tài khoản VTK IAM của bạn vẫn còn nhưng bạn không còn là thành viên. Muốn dùng lại, chủ nhóm phải thêm bạn lại; công việc và tin nhắn cũ không được gắn lại.",
        "Bản sao lưu: cơ sở dữ liệu được sao lưu và mã hóa mỗi đêm; 7 bản gần nhất được giữ trên máy chủ, và mỗi bản được sao sang Cloudflare R2, vị trí lưu do Cloudflare chọn, và giữ ở đó 14 ngày. Dữ liệu đã xóa có thể còn trong bản sao lưu tới 15 ngày.",
        "Nhật ký máy chủ: nhật ký của ứng dụng và nhật ký truy cập của máy chủ web nginx được giữ tối đa 14 ngày rồi tự xóa.",
      ],
    },
    {
      id: "privacy-cookies",
      heading: "5. Cookie",
      paragraphs: [
        "Đăng nhập dùng các cookie httpOnly của API (access_token, refresh_token, iam_id_token, iam_login), chỉ để giữ phiên đăng nhập; trang web không đọc được chúng. Trang không lưu gì trong localStorage. Khi bạn bấm \"Cancel\" ở hộp báo phiên bản mới của thông báo này, của thông báo VTK IAM hay của ứng dụng, trang ghi phiên bản đã để sau vào sessionStorage của thẻ đang mở để không hỏi lại trong thẻ đó; dữ liệu này không được gửi đi đâu và mất khi bạn đóng thẻ hoặc đăng xuất. Không có cookie quảng cáo hay phân tích.",
      ],
    },
    {
      id: "privacy-changes",
      heading: "6. Thay đổi thông báo",
      paragraphs: [
        "Khi thông báo đổi, phiên bản ở đầu trang đổi theo, và ứng dụng hỏi bạn đồng ý với phiên bản mới bằng một hộp thông báo khi bạn mở ứng dụng hoặc quay lại thẻ, không cần đăng nhập lại; câu trả lời được ghi ở VTK IAM.",
      ],
    },
  ],
  sharedPartsHeading: "7. Quyền của bạn và liên hệ",
  sharedPartsText:
    "Quyền của bạn (xem, sửa, xuất, xóa dữ liệu, rút lại đồng ý), cách gửi yêu cầu, thời hạn trả lời, việc thông báo vi phạm trong 72 giờ, quy định về người dưới 16 tuổi và thông tin liên hệ giống nhau cho mọi ứng dụng của cùng người chịu trách nhiệm, nên được nêu một lần ở thông báo của VTK IAM.",
  iamNoticeLinkLabel: "Đọc thông báo của VTK IAM",
  backToApplicationLabel: "Về Task Manager",
};

const englishContent: PrivacyNoticeContent = {
  title: "Task Manager personal data notice",
  versionLabel: "Version",
  otherLanguageLabel: "Tiếng Việt",
  introduction:
    "Task Manager (taskmanager.vantuankhanh.com) is an application for assigning work and chatting within a team. You sign in with your VTK IAM account. This notice covers only the data of Task Manager itself; the account data (email, password, sign-in sessions) is kept by VTK IAM and described in the VTK IAM notice. The same person is responsible for both.",
  summaryHeading: "Summary",
  summaryLines: [
    {
      label: "Data",
      text: "Your name, email, phone number, address and role in the team; the tasks assigned to you; the messages you send and receive in the application.",
    },
    {
      label: "Purpose",
      text: "Assigning and tracking work, chatting between members, sending an invitation when you are added to the team.",
    },
    {
      label: "Recipients",
      text: "The other members of the team; Mailtrap (email delivery, United States) receives your email address to send the invitation; Cloudflare, Inc. (United States) carries every visit; the encrypted backups are stored on Cloudflare R2, at a location Cloudflare chooses.",
    },
    {
      label: "Kept for",
      text: "Until you withdraw your consent or delete your account. Your profile is then anonymized, and the tasks and messages stay for the team.",
    },
    {
      label: "How to delete",
      text: "Withdraw your consent to Task Manager on your VTK IAM account page, or delete your VTK IAM account. To have your tasks and messages deleted as well, ask the team owner to remove you from the team.",
    },
  ],
  sections: [
    {
      id: "privacy-data",
      heading: "1. The data kept",
      items: [
        "Member profile: name, email, phone number, address (may be empty), role (owner or member), status (active or disabled) and when it was created or last changed. The team owner enters these when adding you; you can edit your own name, phone number and address yourself.",
        "Link to VTK IAM: the id of your VTK IAM account, your latest sign-in session and when the application last asked VTK IAM for your verified email (once per sign-in session, at least 15 minutes apart), so that the email here stays the one at VTK IAM.",
        "Tasks: the text the team owner writes, start and end dates, status, and who changed it last.",
        "Messages: the text, the sender, the recipient and when it was sent. Messages are stored as text in the database, without end-to-end encryption.",
        "Ended sessions: when you sign out or are locked at VTK IAM, the application records the session id, the VTK IAM account id and the time, to refuse that session at once.",
        "Server logs: the method, path, status code and processing time of each request (the query of the sign-in pages is not written), the message of each reply, errors, and the employee id or VTK IAM account id on some lines (when a chat connection opens or closes, when an account deletion notice arrives). The application's logs do not contain email addresses, names or IP addresses; the access log of the nginx web server records the IP address, the time, the path and the browser.",
      ],
      paragraphs: [
        "The application keeps no password, photo, date of birth or IP address (apart from the access log of the web server named above), and takes no uploaded files. Tasks and messages are free text: do not write sensitive data about yourself or others in them.",
      ],
    },
    {
      id: "privacy-purposes",
      heading: "2. Purposes",
      items: [
        "Assigning work to members and following the status of tasks.",
        "Chatting between members of the team.",
        "Sending one invitation to your email address when the team owner adds you, so that you sign in with that address.",
        "Recognizing you when you sign in with VTK IAM, and refusing a session that has ended at once.",
      ],
    },
    {
      id: "privacy-recipients",
      heading: "3. Who sees and who receives data",
      items: [
        "Within the team: every signed-in member can read the member list (name, email, phone number, address, role, status); the chat screen shows names and emails. The team owner sees and changes every task; a member sees their own tasks. A message can be read in the application only by the two people of that conversation.",
        "VTK IAM (the same responsible person): the application sends your sign-in token to VTK IAM to ask for your verified email. Each time you open the application or return to its tab, it also asks VTK IAM which notice versions you have agreed to; when you press \"Got it\", VTK IAM records that consent. VTK IAM tells the application when your session ends, when you withdraw your consent and when the account is deleted.",
        "Mailtrap (email delivery, United States): when the team owner adds you, the application sends an invitation to your email address through Mailtrap. Mailtrap receives that address and the text of the email, which contains the same address and the address of the application. The application sends no other email.",
        "Cloudflare, Inc. (United States): every visit to the pages and the API of the application passes through Cloudflare, so Cloudflare sees your IP address, browser and the requests you send. The encrypted backups of the database are stored on Cloudflare R2, at a location Cloudflare chooses.",
      ],
      paragraphs: [
        "Data is stored on the server in Vietnam. Mailtrap and Cloudflare are services abroad, so the part of the data named for each of them leaves Vietnam when they are used. The application has no advertising and no behaviour analytics, and sells no data.",
      ],
    },
    {
      id: "privacy-retention",
      heading: "4. How long data is kept, and deletion",
      items: [
        "Data is kept until you withdraw your consent to Task Manager or delete your VTK IAM account. VTK IAM tells the application in its next daily run (23:30), usually within a day: after you withdraw your consent, or when the account is deleted after the VTK IAM 14-day wait.",
        "On that notice the application anonymizes your profile: the name becomes \"Deleted account\", the email and phone number become placeholders, the address is erased, the link to VTK IAM is removed and the profile is disabled. Your ended sessions are deleted.",
        "Tasks and messages stay for the team, under the anonymized profile. Their text is not changed, so what you or others wrote remains.",
        "To have your tasks and messages deleted too, ask the team owner to remove you from the team: removing a member profile deletes that person's tasks and messages with it. You can also send a request as the VTK IAM notice describes.",
        "After you withdraw your consent, your VTK IAM account goes on, but you are no longer a member. To use the application again, the team owner has to add you again; the old tasks and messages are not linked back.",
        "Backups: the database is backed up and encrypted every night; the 7 newest are kept on the server, and each one is copied to Cloudflare R2, at a location Cloudflare chooses, and kept there for 14 days. Deleted data may remain in backups for up to 15 days.",
        "Server logs: the application's logs and the access logs of the nginx web server are kept for at most 14 days and then deleted automatically.",
      ],
    },
    {
      id: "privacy-cookies",
      heading: "5. Cookies",
      paragraphs: [
        "Signing in uses httpOnly cookies of the API (access_token, refresh_token, iam_id_token, iam_login), only to keep you signed in; the web page cannot read them. The page stores nothing in localStorage. When you press \"Cancel\" on a dialog about a new version of this notice, of the VTK IAM notice or of the application, the page writes the version you put off to the sessionStorage of that tab, so the tab does not ask again; it is not sent anywhere and is gone when you close the tab or sign out. There are no advertising or analytics cookies.",
      ],
    },
    {
      id: "privacy-changes",
      heading: "6. Changes to this notice",
      paragraphs: [
        "When the notice changes, the version at the top of the page changes, and the application asks you in a dialog to agree to the new version when you open it or return to its tab, without signing in again; VTK IAM records your answer.",
      ],
    },
  ],
  sharedPartsHeading: "7. Your rights and the contact",
  sharedPartsText:
    "Your rights (to see, correct, export and delete your data, and to withdraw your consent), how to send a request, response times, the breach notice within 72 hours, the rules for people under 16 and the contact are the same for every application of the same responsible person, so they are described once, in the VTK IAM notice.",
  iamNoticeLinkLabel: "Read the VTK IAM notice",
  backToApplicationLabel: "Back to Task Manager",
};

export const privacyNoticeContentByLanguage: Record<PrivacyNoticeLanguage, PrivacyNoticeContent> = {
  vi: vietnameseContent,
  en: englishContent,
};
