# 19 · Làng tuyết và lò rèn

[Trang tải game](https://usingbot.github.io/A-Cooking-Dad/) · [Windows 1.4.0](https://github.com/usingbot/A-Cooking-Dad/releases/tag/v1.4.0) · [Android 1.4.0](https://github.com/usingbot/A-Cooking-Dad-Andr/releases/tag/v1.4.0) · [Lịch sử cập nhật](../CHANGELOG.md) · [18 · Bữa cơm trước chuyến biển](DevLog-18.md)

**25/12/2026 · Bản 1.4.0 cho Windows và Android**

![Màn hình đầu của game nằm trong bể thủy cung, bảng gỗ A Cooking Dad bên trái, đàn cá bơi quanh rạn san hô](../media/dev19/menu.webp)

Mở game lên, bạn đã ở dưới nước. Đàn cá bơi qua tấm bảng gỗ, nắng rọi xuống rạn san hô, còn Bố thì đợi bạn chọn chuyến đi. Từ đây, hải đồ có thêm một ngôi làng phủ tuyết để ghé, một lò rèn trên đảo núi lửa và 20 loài cá chưa có trong sổ của bạn.

| Trong bản này | |
|---|---|
| Đảo làm lại | Đảo Băng thành làng Frostbell Bay, Đá Lửa rộng thêm 31,7 %, Vịnh Chuối Cong có đồi và đài ngắm |
| Loài cá | 148 loài, thêm 20 loài quanh chân núi lửa |
| Món mới | 14 loại bánh ở Christmas Bakery, gỏi cuốn tôm, kem dừa quay bằng máy |
| Cách chơi | Thế giới riêng có tên, Sinh tồn hoặc Sáng tạo, nâng sao cần câu, Máy ảnh |
| Nền tảng | Windows và Android dùng chung nội dung, cùng số phiên bản |

## Màn hình đầu ở dưới nước

Menu mới là một góc rạn san hô, dựng bằng chính những con cá bạn có thể câu trong game. Màu nước đổi theo giờ trên máy: buổi trưa xanh trong, chiều sẫm dần, đêm xanh thẫm.

![Cũng màn hình đó vào buổi tối, nước xanh thẫm](../media/dev19/menu-toi.webp)

Chọn **Chơi đơn** để mở **Thế giới của bạn**. Mỗi thế giới có tên và mốc lưu riêng. Khi tạo mới, bạn chọn:

- **Sinh tồn** để đi từ trái dừa đầu tiên, hoặc **Sáng tạo** để dựng vườn và dạo đảo tự do.
- **Tốc độ cây trồng** từ 50 % đến 300 %, đổi lại được về sau.
- **Cho phép cheat** nếu muốn thử nghiệm. Thế giới nào từng dùng cheat sẽ được ghi dấu.

![Trang Thế giới của bạn, sổ giấy đặt trên nền thủy cung](../media/dev19/the-gioi.webp)

> **Ván cũ ở đâu?** Ba hành trình của bản trước (Đảo Dừa, Vịnh Chuối Cong, Đá Lửa) tự hiện trong danh sách này. Bạn không phải chép tệp nào.

Trong thế giới Sinh tồn mới, Đá Lửa mở sau khi Bố đã đổi cá với Serika và ghé đủ ba đảo. Hành trình nào từng đến Đá Lửa thì vẫn vào được như cũ.

## Frostbell Bay, ngôi làng trên Đảo Băng

![Toàn cảnh làng Frostbell Bay với cây thông, tiệm bánh mái đỏ, trại tuần lộc và hồ băng](../media/islands/bang.webp)

Đi bè về phía bắc. Từ bến, lối lát đá dẫn lên quảng trường **Bellmarket** có cây thông lớn, chuông gỗ và quầy súp. Tám người dân có việc riêng trong ngày, giờ nghỉ thì ra hồ hoặc quanh quảng trường.

| Ghé đâu | Làm gì |
|---|---|
| **Christmas Bakery**, phía đông | Tự nhào, cán, gấp, nướng và trang trí 14 loại bánh. |
| **Trại Pinehoof**, phía tây | Nướng ba loại bánh gừng, đưa tận miệng tuần lộc. Một bé sẽ nhận tên bạn đặt rồi đi theo Bố. |
| **Hồ băng**, phía nam | Trượt băng và câu cá trên băng. |
| **Đỉnh đồi**, phía bắc | Đi cáp treo lên, rung chuông rồi trượt xe tuyết xuống. |
| **Xưởng băng và bếp súp** | Tạc băng, nấu nồi súp lớn cho cả làng. |

![Bố trong tiệm bánh, bên lò gạch và bàn bột](../media/dev19/tiem-banh.webp)

**Mười bốn loại bánh:** baguette, bánh mì gối, bánh mì sữa, focaccia, croissant, bánh cuộn quế, donut, cupcake, bánh kem dâu tây, bánh kem chocolate, cheesecake, bánh quy gừng, bánh khúc cây Giáng sinh và bánh sinh nhật. Lúa mì trồng trên Đảo Củ Cải, xay thành bột ngay tại cối đá của tiệm.

![Đưa bánh gừng cho bé tuần lộc](../media/dev19/tuan-loc.webp)

![Làng Frostbell Bay lên đèn vào buổi tối](../media/islands/bang-dem.webp)

## Lò rèn trên Mount Ember

![Đảo Đá Lửa rộng hơn, có lò rèn ở mũi bắc, hang phía tây và đường đá quanh chân núi](../media/islands/da-lua.webp)

Đảo có thêm một vòng đường quanh chân núi với bốn chỗ câu: **Bờ đá ấm**, **Suối nhiệt**, **Miệng hang** và **Hồ sâu**. Hai mươi loài mới chia nhau bốn nơi ấy, có loài chỉ lên lúc núi rung chuyển hoặc khi tro đang nguội.

Khi sơ chế cá Hiếm, Đặc biệt và đầu đàn, Bố nhặt được tinh thể. Mang tinh thể tới lò rèn ở mũi bắc rồi tự tay nung cần, gõ búa vào những chỗ còn sáng và nhúng nước.

![Bố gõ búa lên cần câu trên đe, tia lửa bắn ra](../media/dev19/lo-ren.webp)

- **Năm sao** tăng tốc độ dụ, ô kéo, độ ổn định và sức tải. Nếu trượt, cần, số sao, tiền và hai loại tinh thể quý vẫn còn nguyên. Lần sau dễ thành công hơn.
- **Bốn phép khắc**: Dây Êm, Hãm Sóng, Nút Cứu Dây và Vảy Nguội.
- Sao và phép chỉ giúp kéo cá dễ hơn. Không thứ nào làm cá hiếm xuất hiện nhiều hơn.

## Vịnh Chuối Cong cao thêm một tầng

![Đài gỗ nhìn ra biển ở Vịnh Chuối Cong](../media/dev19/dai-ngam.webp)

Mũi tây bắc có ngọn đồi và đài gỗ giữa tán cây, ba lối lên xuống. Sân Khỉ có trò mới **Chuyền giỏ về ổ**: chọn cành đủ chắc để giỏ chuối về tới ổ, tránh chú vẹt đang chắn lối. Hứng chuối cùng Mít cũng khó đoán hơn, vì khỉ biết đổi tay và giả ném.

![Các bạn khỉ chuyền giỏ chuối qua những cành cây về ổ](../media/dev19/chuyen-gio.webp)

## Trong bếp, ngoài vườn và ở quán

![Đĩa gỏi cuốn tôm với chén nước chấm](../media/cooking/goi.webp)

- **Gỏi cuốn** nay có tôm, bún, rau thơm và cà rốt, nhìn rõ qua lớp bánh tráng. Chọn tương đậu hoặc tự pha nước mắm.
- **Cá nướng** được khứa vừa thân từng loài. Cá dày thịt phi lê được hai phần, lươn và cá dáng rồng luôn nướng nguyên con.
- **Kem dừa** quay bằng máy từ chính trái dừa Bố đã nhặt.
- **Cà phê** có hai cách xay: cối tay quay từng vòng, hoặc máy xưởng cho nhanh.
- **Đảo Sữa, Cacao và Cookie** làm bằng tay từng bước: đưa cỏ tận miệng bò, đảo mẻ hạt, rót khuôn sô-cô-la, cắt bánh brownie.
- **Đảo Củ Cải** thành một khu vườn thống nhất: cuốc, xới, làm ẩm, gieo, bón rồi thu, luống nào cũng như nhau.
- **Một Bình nước 12 phần** dùng chung cho bếp, vườn và trại. **Một loại Gỗ dừa** lấy từ việc chặt cây.

![Bố và Cú Mơ ngồi ở hiên quán cà phê](../media/screenshots/hien.webp)

Ngồi xuống bàn ở quán cà phê, Đảo Cookie hay Đảo Hoàng Hôn, góc nhìn mở ra vườn và biển với bầu trời theo đúng giờ trong game.

## Đi biển, bạn thú và Máy ảnh

- **Dải gió** trên biển nối nhau thành đường. Trong phép đo từ Cua Cười sang Ong Mật, đi đúng ba dải gió mất khoảng 21 giây, còn không có gió mất 37 giây.
- **Bóng chuyền** đánh theo set 21, 21, 15 điểm, hoặc trận ngắn 11, 11, 7.
- **Khay đồ câu** nằm ngay dưới màn chơi để đổi cần, phao, mồi và kiểu thu dây.
- **Thủy cung** cho cá ăn bằng một lần bấm. Ba bể nối nhau đúng thứ tự khi đi bộ.
- **Bạn thú** không nói thẳng món mình thích. Mỗi bé cho ba gợi ý, nghe xong Bố phải tự đoán và đi tìm.
- **Cua Dừa** có một câu đố lâu đài cát mới: dẫn nước ra lỗ thoát, giữ sân khô, chừa đường cho cua.
- **Máy ảnh** mở được trên mọi đảo và cả lúc ngồi ở bàn: tạo dáng, tự chụp, đổi góc, sáng tối, mờ nền, lưới và hẹn giờ.

![Các bạn cá đang ăn trong Thủy cung](../media/dev19/thuy-cung.webp)

## Giá cả và độ hiếm

Cá hiếm trước đây lên quá dày nên mua được cần đắt tiền quá sớm. Bản này chỉnh lại: cá Thường chiếm từ 50 đến 83 % tùy vùng, cá đầu đàn khoảng 1,4 đến 2,1 %. Chọn đúng chỗ, đúng giờ và đúng mồi vẫn là cách nhanh nhất để gặp loài đang tìm.

Các con số này lấy từ mô phỏng trên máy, chưa phải số liệu của người chơi thật. Nếu bạn thấy kiếm xu quá chậm hoặc quá nhanh, hãy [kể cho chúng mình](https://github.com/usingbot/A-Cooking-Dad/issues/new?template=feature_request.md).

## Chơi bằng cảm ứng

Bản Android có đủ mọi thứ ở trên. Lời nhắc được viết lại cho ngón tay, không còn tên phím.

![Menu thủy cung trên Android](../media/dev19/an-menu.webp)

| Hoạt động | Cách làm |
|---|---|
| **Lái bè** | Dùng cụm mũi tên bên trái. Nếu quen cần tròn, đổi **Kiểu lái tàu** trong **Cài đặt**. |
| **Căng buồm** | Giữ **Căng buồm** bằng một ngón, đổi làn và nhặt trứng gió bằng ngón còn lại. |
| **Thả câu** | Kéo cần ngắm về phía nước, thả để ném. Kéo về tâm rồi nhả để hủy. |
| **Bóng chuyền** | Chạy bằng tay trái. Tay phải chạm **Giao bóng**, **Lao cứu** hoặc kéo từ nút **Đập** để ngắm. |
| **Cứu vịt** | Dùng một ngón: giữ, kéo rồi thả để ném phao, giữ tiếp để kéo dây. |
| **Chụp ảnh** | Mở menu ba chấm, chọn **Máy ảnh**. |

Chuyển sang ứng dụng khác thì game lưu ngay. Khi quay lại giữa lúc đang nấu, chạm **Tiếp tục** một lần.

## Cập nhật mà vẫn giữ ván

**Windows.** Thoát game, chép thư mục `%APPDATA%\A Cooking Dad` sang chỗ khác làm bản dự phòng rồi giải nén bản mới vào thư mục riêng.

**Android.** Chọn **Tạm dừng → Lưu mốc**, thoát game, giữ ứng dụng cũ rồi mở APK mới và chọn **Cập nhật**. APK 1.4.0 ký cùng khóa với dev.28 nên cài đè được. Nếu máy báo khác chữ ký, hãy dừng cài đặt. Gỡ ứng dụng có thể xóa ván chơi.

Khi mở save cũ, xô nước và các loại gỗ được gộp vào Bình nước và Gỗ dừa đúng một lần. Sau khi đã lưu bằng 1.4.0, đừng mở lại mốc đó bằng bản cũ.

## Điều chúng mình chưa chắc

- Bản Android đã chạy trên máy ảo Android 15. Chúng mình chưa có dịp thử trên điện thoại ARM64 thật, nên rất cần nghe tên máy và độ mượt bạn thấy.
- Lần đầu vào đảo có thể mất vài phút trên máy yếu, vì game phải dựng ánh sáng và nước.
- **Chơi mạng** trên menu mới chỉ là tấm biển báo trước. Bản này chơi một mình và ngoại tuyến.

[Tải game](https://usingbot.github.io/A-Cooking-Dad/#tai) · [Bắt đầu chơi](../docs/Getting-Started.md) · [Câu hỏi thường gặp](../docs/FAQ.md) · [Báo lỗi](https://github.com/usingbot/A-Cooking-Dad/issues/new?template=bug_report.md)
