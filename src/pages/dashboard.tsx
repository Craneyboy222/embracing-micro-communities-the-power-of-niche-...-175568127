import React from 'react';
import { GetServerSideProps } from 'next';
import Layout from '../components/Layout';
import { fetchUserProfile, fetchUserCommunities, fetchUserActivities } from '../services/api';
import { UserProfile, Community, Activity } from '../types';
import ProfileCard from '../components/ProfileCard';
import CommunityCard from '../components/CommunityCard';
import ActivityCard from '../components/ActivityCard';

interface DashboardPageProps {
  profile: UserProfile;
  communities: Community[];
  activities: Activity[];
}

const DashboardPage: React.FC<DashboardPageProps> = ({ profile, communities, activities }) => {
  return (
    <Layout title="Dashboard">
      <div className="container mx-auto px-4">
        <ProfileCard profile={profile} />

        <h1 className="text-2xl font-bold mt-8 mb-4">Your Communities</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communities.map((community) => (
            <CommunityCard key={community.id} community={community} />
          ))}
        </div>

        <h1 className="text-2xl font-bold mt-8 mb-4">Recent Activities</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const [profile, communities, activities] = await Promise.all([
    fetchUserProfile(context.req),
    fetchUserCommunities(context.req),
    fetchUserActivities(context.req),
  ]);

  return {
    props: {
      profile,
      communities,
      activities,
    },
  };
};

export default DashboardPage;
