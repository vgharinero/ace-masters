import ProfilePage from '../page';

const OtherUserProfilePage = async ({ params }: { params: Promise<{ uid: string }> }) => {
  const { uid } = await params;
  return <ProfilePage uid={uid} />;
};

export default OtherUserProfilePage;
