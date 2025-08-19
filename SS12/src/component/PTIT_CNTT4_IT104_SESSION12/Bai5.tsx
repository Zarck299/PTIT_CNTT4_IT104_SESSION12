import React from "react";
type User = {
  firstName: string;
  lastName: string;
};
function formatName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}
const FormatName: React.FC = () => {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };
  return (
    <div>
      Họ và tên: {formatName(user)}
    </div>
  );
};

export default FormatName;