import React from 'react';
import { CrudModal } from './modals/CrudModal';
import { CartModal } from './modals/CartModal';

export const CrudModals = () => {
    return (
        <>
            <CrudModal />
            <CartModal />
        </>
    );
};
