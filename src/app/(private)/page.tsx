import { PATHS } from '@constants/paths';
import { redirect } from 'next/navigation';

const HomePage = () => redirect(PATHS.TOURNAMENTS);

export default HomePage;
