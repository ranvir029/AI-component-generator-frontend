import React, { use, useState } from "react";
import Select from "react-select";
import { FaCode } from "react-icons/fa6";
import Editor from "@monaco-editor/react";
import { IoCopyOutline } from "react-icons/io5";
import { HiOutlineDownload } from "react-icons/hi";
import { MdOutlineOpenInNew } from "react-icons/md";
import { SlRefresh } from "react-icons/sl";
//import { GoogleGenAI } from "@google/genai";
import { BeatLoader } from "react-spinners";
import { toast } from "react-toastify";
import { IoCloseCircleOutline } from "react-icons/io5";
import axios from "axios";

const Home = () => {
  const options = [
    { value: "html-css", label: "HTML+CSS" },
    { value: "html-tailwind", label: "HTML+Tailwind CSS" },
    { value: "html-bootstrap", label: "HTML+Bootstrap" },
    { value: "html-css-js", label: "HTML+CSS+JS" },
    { value: "html-tailwind-bootstrap", label: "HTML+Tailwind+Bootstrap" },
  ];
  const [editor, setEditor] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPropmt] = useState("");
  const [framework, setFramework] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [newTab, setNewTab] = useState(false);
  const [refresh, setRefresh] = useState(0);
  // Removes Markdown code fences like ```html ... ```
  function extractCleanCode(text) {
    if (!text) return "";

    // Try to extract code between triple backticks
    const match = text.match(/```[a-zA-Z]*\n([\s\S]*?)```/);

    if (match && match[1]) {
      return match[1].trim(); // return only the code part
    }

    // If no triple backticks found, just return raw text
    return text.trim();
  }
  async function getResponse() {
    if (!prompt.trim()) {
      toast.warning("Please enter a prompt before generating!", {
        position: "top-left",
        closeOnClick: true,
      });
      return;
    }
    setLoading(true);
    setEditor(false);
    try {
      const res = await axios.post(" https://ai-component-generator-uzgu.onrender.com/generate", {
        prompt,
        framework
      });
      setEditor(true);
      setCode(extractCleanCode(res.data.text));
    } catch (err) {
      toast.error("Failed to fetch AI response");
    } finally {
      setLoading(false);
    }
  }

  // copy to clipboard
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      toast.success("copy to clipboard", {
        closeOnClick: true,
      });
    } catch (err) {
      toast.error("unable to copy,Please try again!");
    }
  };
  // download file
  const downloadFile = () => {
    const fileName = "UIForge code.html";
    const blob = new Blob([code], { type: "textplain" });
    let url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("File downloaded successfully!", {
      closeOnClick: true,
    });
    // open in new tab
  };
  return (
    <div className="flex flex-col md:flex-row mt-5 p-4 md:p-10 gap-6 md:gap-20 justify-center overflow-y-hidden">
      {/* Left Panel */}
      <div className="left bg-[#292929] h-auto md:h-[70vh] w-full md:w-[50%] rounded-2xl">
        <div className="p-5 md:p-7">
          <h2 className="text-2xl md:text-[2.2rem] text-[#9530ed] font-medium">
            AI component generator
          </h2>
          <p className="text-base md:text-[1.1rem] text-white font-medium tracking-tight">
            From idea to component — faster, smarter, with AI
          </p>
          <h2 className="text-lg md:text-xl text-[#b061f6] font-medium mt-3 mb-2">
            Framework
          </h2>
          <Select
            options={options}
            onChange={(e) => setFramework(e.value)}
            className="w-full"
          />
          <h2 className="text-xl md:text-2xl text-[#9b4be2] font-medium tracking-tight mt-3">
            Describe Your Component
          </h2>
          <textarea
            onChange={(e) => setPropmt(e.target.value)}
            value={prompt}
            className="w-full bg-[#2f2f2f] h-[150px] md:h-[154px] mt-2 text-[#f7eeff] font-normal rounded-2xl resize-none p-3 
           placeholder:text-white text-[1rem] 
           border-2 border-[#9530ed] 
           focus:outline-none focus:ring-[#9530ed] focus:border-[#9530ed]"
            placeholder="Type your UI idea...."
          ></textarea>
          <button
            onClick={getResponse}
            className="rounded-xl mt-3 bg-gradient-to-r from-[#7127b1] to-[#9530ed] cursor-pointer px-5 py-3 text-white text-[16px] font-normal items-center"
          >
            Generate
          </button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="right h-auto md:h-[70vh] relative w-full md:w-[48vw] rounded-2xl flex justify-center flex-col items-center">
        {editor === false ? (
          <>
            {loading ? (
              <div className="loader flex absolute items-center justify-center w-full h-full left-0 top-0">
                <BeatLoader size={15} color="#9530ed" />
              </div>
            ) : (
              <div className="items-center flex flex-col text-center p-6">
                <FaCode className="text-white text-6xl bg-purple-600 rounded-full p-2" />
                <p className="text-gray-400 text-sm md:text-base mt-2">
                  Your component and code will appear here
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex bg-[#313030] w-full items-center justify-between px-3 md:px-15 py-2 md:py-3 rounded-[8px]">
              <div
                onClick={() => setTab(1)}
                className={`btn text-white font-medium text-sm md:text-[16.3px] px-6 md:px-12 py-2 md:py-3 w-1/2 md:w-[30%] cursor-pointer rounded-xl transition-all ${
                  tab == 1 ? "bg-[#9b4be2]" : ""
                }`}
              >
                Code
              </div>
              <div
                onClick={() => setTab(2)}
                className={`btn text-white font-medium text-sm md:text-[16.3px] px-6 md:px-12 py-2 md:py-3 w-1/2 md:w-[30%] cursor-pointer rounded-xl transition-all ${
                  tab == 2 ? "bg-[#9b4be2]" : ""
                }`}
              >
                Preview
              </div>
            </div>

            {/* Code / Preview */}
            {tab == 1 ? (
              <>
                <div className="bg-[#9530ed] w-full flex justify-between items-center px-4 md:px-10 py-2">
                  <h1 className="text-white font-medium text-sm md:text-[17px]">
                    Code editor
                  </h1>
                  <div className="flex gap-2 md:gap-3 items-center">
                    <button
                      onClick={copyCode}
                      className="h-[30px] w-[30px] bg-white flex items-center justify-center rounded-[7px] hover:bg-[#ece7e7] cursor-pointer"
                    >
                      <IoCopyOutline />
                    </button>
                    <button
                      onClick={downloadFile}
                      className="h-[30px] w-[30px] bg-white flex items-center justify-center rounded-[7px] hover:bg-[#ece7e7]  cursor-pointer"
                    >
                      <HiOutlineDownload />
                    </button>
                  </div>
                </div>
                <div className="h-[50vh] md:h-[70vh] w-full -mt-1">
                  <Editor value={code} theme="vs-dark" language="html" />
                </div>
              </>
            ) : (
              <>
                <div className="bg-[#9530ed] w-full flex justify-between items-center px-4 md:px-10 py-2">
                  <h1 className="text-white font-medium text-sm md:text-[17px]">
                    Live preview
                  </h1>
                  <div className="flex gap-2 md:gap-3 items-center">
                    <button
                      title="Open in a New Tab"
                      onClick={() => setNewTab(true)}
                      className="h-[30px] w-[30px] bg-white flex items-center justify-center rounded-[7px] hover:bg-[#ece7e7]"
                    >
                      <MdOutlineOpenInNew />
                    </button>
                    <button
                      onClick={() => setRefresh((prev) => prev + 1)}
                      title="Refresh"
                      className="h-[30px] w-[30px] bg-white flex items-center justify-center rounded-[7px] hover:bg-[#ece7e7]"
                    >
                      <SlRefresh />
                    </button>
                  </div>
                </div>
                <iframe
                  key={refresh}
                  srcDoc={code}
                  className="h-[50vh] md:h-[70vh] w-full -mt-1 rounded-b-2xl bg-white"
                ></iframe>
              </>
            )}

            {/* Fullscreen New Tab */}
            {newTab && (
              <div className="fixed inset-0 w-full h-full bg-white z-50">
                <button
                  onClick={() => setNewTab(false)}
                  className="absolute top-4 right-4 text-black hover:text-[#e22828] transition-colors duration-200 cursor-pointer"
                >
                  <IoCloseCircleOutline size={35} />
                </button>
                <iframe
                  srcDoc={code}
                  className="w-full h-full rounded-none border-none"
                ></iframe>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
