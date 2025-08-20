import React from 'react';
import { GetServerSideProps } from 'next';
import Layout from '../components/Layout';
import { fetchUserProfile } from '../services/api';
import { UserProfile } from '../types';
import ProfileForm from '../components/ProfileForm';

interface ProfilePageProps {
  profile: UserProfile;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ profile }) => {
  return (
    <Layout title="Profile">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-4">Your Profile</h1>
        <ProfileForm profile={profile} />
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const profile = await fetchUserProfile(context.req);

  return {
    props: {
      profile,
    },
  };
};

export default ProfilePage;
