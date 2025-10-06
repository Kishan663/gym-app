import React from 'react';
import PropTypes from 'prop-types';

export default function Logo({ width = '50px' }) {
    return (
        <img
            src="/path-to-your-logo.png" // Replace with the actual path to your logo image
            alt="Logo"
            style={{ width }}
        />
    );
}

Logo.propTypes = {
    width: PropTypes.string,
};
