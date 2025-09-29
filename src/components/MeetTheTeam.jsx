import React from 'react';


const MeetTheTeam = () => {
  const teamMembers = [
    {
      name: "John Doe",
      position: "Director",
      image: "https://react-landing-page-template-93ne.vercel.app/img/team/01.jpg" // Add your image URL here
    },
    {
      name: "Mike Doe",
      position: "Senior Designer",
      image: "https://react-landing-page-template-93ne.vercel.app/img/team/02.jpg" // Add your image URL here
    },
    {
      name: "Jane Doe",
      position: "Senior Designer",
      image: "https://react-landing-page-template-93ne.vercel.app/img/team/03.jpg" // Add your image URL here
    },
    {
      name: "Karen Doe",
      position: "Project Manager",
      image: "https://react-landing-page-template-93ne.vercel.app/img/team/04.jpg" // Add your image URL here
    }
  ];

  return (
    <section className="meet-the-team">
      <div className="container">
        <div className="section-header">
          <h2>MEET THE TEAM</h2>
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus leonec.
          </p>
          <div className="divider"></div>
        </div>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-member">
              <div className="member-photo">
                <div className="photo-placeholder">
                  <img src={member.image} alt={member.name} />
                </div>
              </div>
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <p className="member-position">{member.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetTheTeam;