export default function ListCourse() {
    const course = ["HTML", "CSS", "JavaScript", "ReactJS"];
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Danh sách khóa học:</h2>
      <ol style={{display: "inline-block", textAlign: "left"}}>
        {course.map((course, index)=> (
            <li key={index}>{course}</li>
        ))}
      </ol>
    </div>
  )
}