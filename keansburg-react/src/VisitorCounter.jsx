import { useEffect, useState } from 'react';

function VisitorCounter() {

  const [visitors, setVisitors] = useState(0);

  useEffect(() => {

    let count = Number(localStorage.getItem('visitorCount')) || 0;

    count++;

    localStorage.setItem('visitorCount', count);

    setVisitors(count);

  }, []);

  return (
    <div className="visitor-counter">
      👥 Visitors: {visitors.toLocaleString()}
    </div>
  );
}

export default VisitorCounter;