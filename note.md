"Stack" đến từ expo-router (thực chất dựa trên react-navigation).
Nó hoạt động theo kiểu ngăn xếp (stack navigation):
    Màn hình mới được push lên trên màn hình hiện tại.
    Khi bấm back thì nó pop để quay lại màn hình trước.
Trong expo-router, mỗi file trong app/ chính là route.
    app/index.tsx → / (trang chủ).
    app/explore.tsx → /explore.
Nhưng "(tabs)" lại đặc biệt:
    Dùng ngoặc () để group route, không ảnh hưởng đến URL.
    Ở đây (tabs) là một group chứa các tab (home, explore,…).
Bên trong (tabs) có _layout.tsx → đây không phải là route trực tiếp, mà là layout file.
    Layout file bắt đầu bằng _ để expo-router hiểu rằng nó là config/navigation wrapper cho toàn bộ folder đó.
    Trong trường hợp này, app/(tabs)/_layout.tsx sẽ định nghĩa Bottom Tab Navigator cho các màn hình index.tsx, explore.tsx.
StatusBar là thanh trên cùng của điện thoại (hiển thị giờ, pin, WiFi, 4G…).
    Trong React Native/Expo, bạn có thể chỉnh style:
    light → chữ trắng.
    dark → chữ đen.
    auto → tự đổi theo theme.
    
Một số khái niệm:
() = nhóm route (group).
_layout.tsx = file định nghĩa navigation cho cả group.
Collapsible: một panel có thể mở/đóng (accordion).
ExternalLink: link mở ra ngoài app.
ParallaxScrollView: ScrollView có hiệu ứng parallax cho header (ảnh di chuyển khác tốc độ khi scroll).
ThemedText, ThemedView: text/view nhưng có hỗ trợ theme (dark/light).
IconSymbol: icon được tuỳ chỉnh.
