import React from 'react'
    const UserInfo: React.FC = () => {
        const user ={
            fullName: "Nguyễn Văn A",
            gender: "Nam",
            dob: "06/03/2024",
            email: "nva@gmail.com",
            address: "Thanh Xuân, Hà Nội",
        };
        return (
            <div style={{ margin: "20px" }}>
                <h2 style={{ textAlign: "center" }}>Thông tin cá nhân</h2>
                <ul style={{ listStyleType: "none", padding: 0, lineHeight: "1.8" }}>
                  <li>
                    <strong>Họ và tên:</strong> {user.fullName}
                  </li>
                  <li>
                    <strong>Giới tính:</strong> {user.gender}
                  </li>
                  <li>
                    <strong>Ngày sinh:</strong> {user.dob}
                  </li>
                  <li>
                    <strong>Email:</strong> {user.email}
                  </li>
                  <li>
                    <strong>Địa chỉ:</strong> {user.address}
                  </li>
                </ul>
            </div>
        );
    }
export default UserInfo;    