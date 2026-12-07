import React, { forwardRef } from 'react';
import BrandLogo from '../../ui/BrandLogo';

const Logo = forwardRef((props, ref) => {
  return (
    <div ref={ref} className="flex-shrink-0">
      <a href="#" aria-label="SMC Home" className="group inline-flex items-center">
        <BrandLogo size="sm" />
      </a>
    </div>
  );
});

Logo.displayName = 'Logo';
export default Logo;
