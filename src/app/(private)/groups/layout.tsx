import type { PropsWithChildren } from 'react';
import { CenteredColumn } from '../desktop.columns';

const Layout = ({ children }: PropsWithChildren) => <CenteredColumn>{children}</CenteredColumn>;

export default Layout;
