const Footer = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full py-3 text-center bg-gradient-to-r from-blue-900 to-blue-400 z-50">
      <div className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent font-semibold">
        &copy; {new Date().getFullYear()} AI Chatbot. All rights reserved.
      </div>
      <div className="text-sm bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
        Developed by Saurabh Gupta
      </div>
    </div>
  );
};

export default Footer;
