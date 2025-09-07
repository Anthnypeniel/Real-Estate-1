import React, { useState } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const contact = () => {

    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "2b71c1a1-367e-45ab-b5de-5b03ae6a1a16");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("form submitted successfully!");
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
  };

  return (
    <motion.div
     initial={{opacity: 0, x:-200}}
        transition={{duration: 1}}
        whileInView={{opacity: 1, x:0}}
        viewport={{once: true}}
    className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden " id="contact" >
         <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center" > Connect <span className="underline underline-offset-4 decoration-1 font-light ">With Us</span></h1>
        <p className="text-center mx-auto text-gray-500 mb-12 max-w-80 " >Real stories of those who found Home with us</p>

        <form onSubmit={onSubmit} className="max-w-2xl mx-auto text-gray pt-8  " >
          <div className="flex flex-wrap" >
                <div className="w-full md:w-1/2 text-left" >
                    Your Name
                    <input className=" w-full border border-gray-300 roudned py-3 px-4 mt-2 " name="name" type="text" placeholder="name" required/>
                </div>

                <div className="w-full md:w-1/2 text-left md:pl-4 " >
                    Your Email
                    <input className=" w-full border border-gray-300 roudned py-3 px-4 mt-2  " name="email" type="email" placeholder="email" required/>
                </div>
          </div>
          <div className="text-left my-6" >
            Message
            <textarea
            className="w-full border border-gray-300 rounded py-3 px-4 mt-2 h-32 resize-none"
             placeholder="message" required name="message" >

            </textarea>
          </div>
          <button className="bg-blue-600 text-white mb-10 py-2 px-12 cursor-pointer " >
            {result ? result : "Send Message"}
          </button>
        </form>

    </motion.div>
  )
}

export default contact