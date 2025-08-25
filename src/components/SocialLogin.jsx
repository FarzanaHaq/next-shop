import { doSocialLogin } from "../app/actions/index.js";
import React from "react";
import { FaGoogle } from "react-icons/fa";


const SocialLogin = () => {
  return (
   <div className="flex justify-center  ">
     <form action={doSocialLogin}>
      <button className="b mr-5" type="submit" name="action" value="google">
        <FaGoogle className="text-[25px] " />
      </button>
    </form>
   </div>
  );
};

export default SocialLogin;
