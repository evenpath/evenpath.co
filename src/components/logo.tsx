const Logo = () => (
    <svg width="130" height="30" viewBox="0 0 130 30" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor="hsl(196 79% 49%)" />
        <stop offset="100%" stopColor="hsl(170 60% 40%)" />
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
  