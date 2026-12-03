import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VeritasCaseStudy from './projects/VeritasCaseStudy';
import LocusCaseStudy from './projects/LocusCaseStudy';
import SpendSmartCaseStudy from './projects/SpendSmartCaseStudy';
import AirbnbCaseStudy from './projects/AirbnbCaseStudy';
import VosynCaseStudy from './projects/VosynCaseStudy';
import '../components/ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const renderProject = () => {
    switch(id) {
      case '1':
        return <AirbnbCaseStudy />;
      case '4':
      case 'spendsmart':
        return <SpendSmartCaseStudy />;
      case '5':
      case 'locus':
        return <LocusCaseStudy />;
      case '7':
      case 'vosyn':
        return <VosynCaseStudy />;
      case '6':
      case 'veritas':
        return <VeritasCaseStudy />;  
      default:
        return (
          <div className="container" style={{ padding: '8rem 5%', textAlign: 'center' }}>
            <h2>Project not found</h2>
            <button 
              onClick={() => navigate('/')} 
              className="btn btn-primary"
              style={{ marginTop: '2rem' }}
            >
              Back to Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="project-detail">
      {renderProject()}
    </div>
  );
};

export default ProjectDetail;