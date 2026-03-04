import { useState } from "react";
import { realAnalysis } from "../data/realAnalysis";
import TopicLayout from "../components/TopicLayout";
import Header from "../components/Header";
import Breadcrumb from "../components/Breadcrumb";

function RealAnalysis() {
  const [selectedTopic, setSelectedTopic] = useState(
    realAnalysis.topics[0]
  );

  return (
    <div>
      <Header />
<Breadcrumb
  courseTitle={realAnalysis.title}
  topicTitle={selectedTopic.title}
/>

      <div style={{ display: "flex", minHeight: "calc(100vh - 100px)" }}>
        
        {/* Sidebar */}
        <div
          style={{
            width: "260px",
            backgroundColor: "#f8f9fa",
            borderRight: "1px solid #ddd",
            padding: "20px"
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>
            {realAnalysis.title}
          </h3>

          {realAnalysis.topics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              style={{
                padding: "10px",
                marginBottom: "8px",
                cursor: "pointer",
                borderRadius: "4px",
                backgroundColor:
                  selectedTopic.id === topic.id
                    ? "#e2e8f0"
                    : "transparent",
                fontWeight:
                  selectedTopic.id === topic.id
                    ? "bold"
                    : "normal"
              }}
            >
              {topic.title}
            </div>
          ))}
        </div>

        {/* Content */}
        <TopicLayout topic={selectedTopic} />
      </div>
    </div>
  );
}

export default RealAnalysis;