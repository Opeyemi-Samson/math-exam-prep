import { useState } from "react";
import { BlockMath } from "react-katex";

function PracticeQuestion({ questionData, index }) {
  const [show, setShow] = useState(false);

  return (
    <div style={{ marginBottom: "25px" }}>
      <p>
        <strong>{index + 1}.</strong> {questionData.question}
      </p>

      <button
        onClick={() => setShow(!show)}
        style={{
          padding: "6px 12px",
          backgroundColor: "#ff9800",
          border: "none",
          color: "white",
          cursor: "pointer",
          borderRadius: "4px",
          marginTop: "8px"
        }}
      >
        {show ? "Hide Solution" : "Show Solution"}
      </button>

      {show && (
        <div
          style={{
            marginTop: "15px",
            paddingLeft: "15px",
            borderLeft: "3px solid #ff9800"
          }}
        >
          {questionData.solution.map((step, i) => (
            <div key={i} style={{ marginBottom: "8px" }}>
              {step.text && <p>{step.text}</p>}
              {step.math && <BlockMath math={step.math} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TopicLayout({ topic }) {
  const getSectionStyle = (type) => {
    switch (type) {
      case "definition":
        return {
          backgroundColor: "#e3f2fd",
          padding: "20px",
          borderLeft: "5px solid #2196f3",
          borderRadius: "5px"
        };
      case "example":
        return {
          backgroundColor: "#f1f8e9",
          padding: "20px",
          borderLeft: "5px solid #4caf50",
          borderRadius: "5px"
        };
        case "theorem":
  return {
    backgroundColor: "#ede9fe",
    padding: "20px",
    borderLeft: "5px solid #7c3aed",
    borderRadius: "5px"
  };

case "proof":
  return {
    backgroundColor: "#fdf2f8",
    padding: "20px",
    borderLeft: "5px solid #db2777",
    borderRadius: "5px"
  };
      case "practice":
        return {
          backgroundColor: "#fff3e0",
          padding: "20px",
          borderLeft: "5px solid #ff9800",
          borderRadius: "5px"
        };
      default:
        return { padding: "20px" };
    }
  };

  return (
    <div style={{ padding: "40px", flex: 1 }}>
      <h2 style={{ marginBottom: "20px" }}>{topic.title}</h2>

      {topic.sections.map((section, index) => (
        <div
          key={index}
          style={{
            marginBottom: "30px",
            ...getSectionStyle(section.type)
          }}
        >
          <h3 style={{ marginBottom: "15px" }}>
            {section.type.toUpperCase()}
          </h3>

          {/* Normal Content Sections */}
          {section.content &&
            section.content.map((item, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                {item.text && <p>{item.text}</p>}
                {item.math && <BlockMath math={item.math} />}
              </div>
            ))}

          {/* Practice Section */}
          {section.questions &&
            section.questions.map((q, i) => (
              <PracticeQuestion
                key={i}
                questionData={q}
                index={i}
              />
            ))}
        </div>
      ))}
    </div>
  );
}

export default TopicLayout;