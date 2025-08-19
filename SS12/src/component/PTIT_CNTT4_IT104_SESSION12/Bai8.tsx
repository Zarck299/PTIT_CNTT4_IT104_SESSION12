import React from "react";

const Table: React.FC = () => {
  const data = [
    {
      id: 1,
      name: "Malcolm Lockyer",
      dob: "21/03/1961",
      gender: "Nam",
      address: "New york",
    },
    {
      id: 2,
      name: "Maria",
      dob: "11/02/1990",
      gender: "Nữ",
      address: "London",
    },
  ];

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>STT</th>
            <th style={styles.th}>Họ và tên</th>
            <th style={styles.th}>Ngày sinh</th>
            <th style={styles.th}>Giới tính</th>
            <th style={styles.th}>Địa chỉ</th>
            <th style={styles.th}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <TableRow key={item.id} index={index + 1} {...item} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

type RowProps = {
  index: number;
  name: string;
  dob: string;
  gender: string;
  address: string;
};

const TableRow: React.FC<RowProps> = ({ index, name, dob, gender, address }) => {
  return (
    <tr>
      <td style={styles.td}>{index}</td>
      <td style={styles.td}>{name}</td>
      <td style={styles.td}>{dob}</td>
      <td style={styles.td}>{gender}</td>
      <td style={styles.td}>{address}</td>
      <td style={styles.td}>
        <button style={styles.editBtn}>Sửa</button>
        <button style={styles.deleteBtn}>Xóa</button>
      </td>
    </tr>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
  },
  th: {
    background: "#f9fafb",
    padding: "12px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "14px",
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "12px",
    fontSize: "14px",
    borderBottom: "1px solid #eee",
  },
  editBtn: {
    background: "#f3f4f6",
    color: "#333",
    border: "none",
    padding: "6px 12px",
    marginRight: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Table;
