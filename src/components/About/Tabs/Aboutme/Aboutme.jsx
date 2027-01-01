import { useCallback } from "react";
import axios from "axios";
import "./Aboutme.css";
import Empty from "../LoadingEmpty/Empty";
import { Badge } from "../../../ui/badge";
import { Button } from "../../../ui/button";
import AboutLoadingSkeleton from "../../AboutLoadingSkeleton";
import { useCachedAboutData } from "../../aboutDataCache";
const API_BASE = process.env.REACT_APP_API_URL;

const AboutMe = () => {
  const fetchProfile = useCallback(
    () => axios.get(`${API_BASE}/api/aboutme`).then((res) => res.data || {}),
    [],
  );
  const { data: profile, loading, retry } = useCachedAboutData(
    "profile",
    fetchProfile,
  );

  if (loading) return <AboutLoadingSkeleton variant="about" />;
  if (!profile)
    return (
      <Empty
        title="No Profile Found"
        description="It seems the profile information is currently unavailable."
        onRetry={retry}
      />
    );

  return (
    <>
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <div className="title-underline"></div>
      </div>
      <div className="about-content-grid">
        <div className="about-text-content">
          <div className="intro-card">
            <div className="greeting">
              <span className="wave">👋</span>
              <h3>
                Hello! I'm{" "}
                <span className="name-highlight">{profile.full_name}</span>
              </h3>
            </div>
            <p className="bio-text">{profile.passionate_summary}</p>

            <div className="journey-stats">
              <div className="stat-item">
                <div className="stat-number">{profile.years_learning}+</div>
                <div className="stat-label">Years Learning</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{profile.projects_built}+</div>
                <div className="stat-label">Projects Built</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{profile.current_cgpa}</div>
                <div className="stat-label">Current CGPA</div>
              </div>
            </div>

            <div className="interests-section">
              <h4>What Drives Me</h4>
              <div className="interest-tags">
                {profile.drivers.map((tag, i) => (
                  <Badge key={i} variant="secondary" className="interest-tag">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="about-image-section">
          <div className="profile-card">
            <div className="profile-image-wrapper">
              <img
                src={profile.profile_pic_url}
                alt={profile.full_name}
                className="profile-image"
              />
              <div className="image-border"></div>
            </div>
            <div className="card-footer">
              <h4>{profile.full_name}</h4>
              <p>{profile.designation}</p>
              <div className="quick-connect">
                <Button className="connect-btn">Let's Connect</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutMe;
