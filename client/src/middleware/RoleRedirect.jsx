import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import storeContext from '../context/storeContext';

// Reads the store when it actually renders, so the role is never stale.
const RoleRedirect = () => {
    const { store } = useContext(storeContext);

    if (!store.userInfo) {
        return <Navigate to='/' replace />
    }

    return store.userInfo.role === 'admin'
        ? <Navigate to='/dashboard/admin' replace />
        : <Navigate to='/dashboard/writer' replace />
};

export default RoleRedirect;
