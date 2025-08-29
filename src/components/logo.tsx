const Logo = () => (
    <svg width="130" height="30" viewBox="0 0 130 30" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor="#3B82F6" /> 
        <stop offset="50%" stopColor="#25A2C4" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
    <text 
      x="0" 
      y="25" 
      fontFamily="Space Grotesk, sans-serif" 
      fontSize="30" 
      fontWeight="bold" 
      fill="url(#logoGradient)"
    >
      EvenPath
    </text>
  </svg>
  );
  
  export default Logo;
  