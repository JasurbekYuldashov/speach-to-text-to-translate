import * as React from "react";

const Button = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return <button className="btn" {...props} />;
};

export default Button;
