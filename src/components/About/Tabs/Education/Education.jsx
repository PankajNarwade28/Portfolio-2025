import React, { useCallback } from "react";
import "./Education.css";
import Empty from "../LoadingEmpty/Empty";
import axios from "axios";
import AboutLoadingSkeleton from "../../AboutLoadingSkeleton";
import { useCachedAboutData } from "../../aboutDataCache";
const API_BASE = process.env.REACT_APP_API_URL;

const EducationSection = () => {
  const fetchEducation = useCallback(async () => {
    const format = await axios.get(`${API_BASE}/api/education`);
    return format.data.map((edu) => ({
      id: edu.id,
      degree: edu.degree,
      institution: edu.college_name,
      field_of_study: edu.field_of_study,
      location: edu.location,
      duration: `${edu.start_year}-${edu.end_year || "Present"}`,
      grade: `${edu.grade_type || ""}: ${edu.grade_value || ""} ${edu.grade_extra ? `(${edu.grade_extra})` : ""}`,
      status: edu.is_current ? "current" : "completed",
      description: edu.specialization,
    }));
  }, []);
  const { data: education, loading, retry } = useCachedAboutData(
    "education",
    fetchEducation,
  );

  if (loading) return <AboutLoadingSkeleton variant="education" />;

  if (!education?.length) {
    return (
      <Empty
        title="No education records found."
        description="Check Backend on Hosting Platform or Database."
        onRetry={retry}
      />
    );
  }
  return (
    <>
      <div className="section-header">
        <h2 className="section-title">Educational Journey</h2>
        <div className="title-underline"></div>
      </div>

      <div className="education-timeline">
        {education.map((edu, index) => (
          <div key={edu.id} className={`timeline-item ${edu.status}`}>
            <div className="timeline-connector">
              <div className="timeline-dot"></div>
              {index < education.length - 1 && (
                <div className="timeline-line"></div>
              )}
            </div>

            <div className="education-card">
              <div className="card-header">
                <div className="duration-badge">{edu.duration}</div>

                {edu.status === "current" && (
                  <div className="current-badge">
                    <div className="pulse-dot"></div>
                    <span>Current</span>
                  </div>
                )}
              </div>

              <div className="card-content">
                <h3 className="degree-title">
                  {edu.degree}
                  <span className="degree-field text-sm text-purple-400 font-medium">
                    • {edu.field_of_study}
                  </span>
                </h3>

                <p className="institution">
                  {edu.institution}
                  <span className="location">📍 {edu.location}</span>
                </p>

                <p className="description">{edu.description}</p>
              </div>

              <div className="card-footer">
                <div className="grade-display">
                  <span className="grade-value">{edu.grade}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default EducationSection;
