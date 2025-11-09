import React from 'react';
import { profileData } from '../mock';
import { Card } from './ui/card';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {profileData.aboutText}
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-3xl font-light mb-2">{profileData.experience}</div>
                <div className="text-sm text-muted-foreground">Experience</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-3xl font-light mb-2">{profileData.companiesWorked}</div>
                <div className="text-sm text-muted-foreground">Companies</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="text-3xl font-light mb-2">{profileData.technologiesMastered}</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </Card>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-slate-600 to-slate-400 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
              <img 
                src={profileData.photo} 
                alt={profileData.name}
                className="relative rounded-lg w-full max-w-md object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
