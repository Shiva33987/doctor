import React from 'react';
import PodcastHero from '../components/PodcastHero';
import PodcastCategories from '../components/PodcastCategories';
import RecentDiscussions from '../components/RecentDiscussions';
import PodcastCTA from '../components/PodcastCTA';
import PodcastStats from '../components/PodcastStats';

const Podcast = () => {
  return (
    <>
      <PodcastHero />
      <PodcastCategories />
      <RecentDiscussions />
      <PodcastCTA />
      <PodcastStats />
    </>
  );
};

export default Podcast;
