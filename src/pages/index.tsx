import React from 'react';
import Link from 'next/link';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { fetchPopularCommunities, fetchRecentDiscussions } from '../services/api';
import { Community, Discussion } from '../types';
import Layout from '../components/Layout';
import CommunityCard from '../components/CommunityCard';
import DiscussionCard from '../components/DiscussionCard';

interface HomePageProps {
  communities: Community[];
  discussions: Discussion[];
}

const HomePage: React.FC<HomePageProps> = ({ communities, discussions }) => {
  return (
    <Layout title="Home">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-4">Popular Communities</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>

        <h1 className="text-2xl font-bold mt-8 mb-4">Recent Discussions</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {discussions.map((discussion) => (
            <DiscussionCard key={discussion.id} discussion={discussion} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  const [communities, discussions] = await Promise.all([
    fetchPopularCommunities(),
    fetchRecentDiscussions(),
  ]);

  return {
    props: {
      communities,
      discussions,
    },
  };
};

export default HomePage;
