
// import React, { useState } from "react";

// export default function FilePreviewer() {
//   const [files, setFiles] = useState([]);
//   const [previewFile, setPreviewFile] = useState(null);

//   const handleFileUpload = (event) => {
//     const newFiles = Array.from(event.target.files);
//     setFiles((prev) => [...prev, ...newFiles]);
//   };

//   const handlePreview = (file) => {
//     if (previewFile && previewFile.name === file.name) {
//       setPreviewFile(null);
//     } else {
//       setPreviewFile(file);
//     }
//   };

//   const handleDownload = (file) => {
//     const url = URL.createObjectURL(file);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = file.name;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   // ✅ Upload to Spring Boot
//   const handleUpload = async () => {
//     if (files.length === 0) {
//       alert("No files selected!");
//       return;
//     }

//     const formData = new FormData();
//     files.forEach((file) => {
//       formData.append("files", file);
//     });

//     try {
//       const res = await fetch("http://localhost:8080/api/files/upload", {
//         method: "POST",
//         body: formData,
//       });

//       if (res.ok) {
//         alert("Files uploaded successfully!");
//         setFiles([]);
//       } else {
//         alert("Upload failed!");
//       }
//     } catch (error) {
//       console.error("Upload error:", error);
//       alert("Error uploading files");
//     }
//   };

//   const renderPreview = () => {
//     if (!previewFile) return null;

//     const fileType = previewFile.type;
//     const url = URL.createObjectURL(previewFile);

//     if (fileType.includes("image")) {
//       return <img src={url} alt={previewFile.name} style={{ maxWidth: "100%", maxHeight: "500px" }} />;
//     }
//     if (fileType.includes("pdf")) {
//       return <iframe src={url} title="PDF Preview" width="100%" height="500px" />;
//     }
//     if (fileType.includes("text")) {
//       return <iframe src={url} title="Text Preview" width="100%" height="500px" />;
//     }
//     if (fileType.includes("sheet") || previewFile.name.endsWith(".xlsx")) {
//       return (
//         <iframe
//           src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
//           width="100%"
//           height="500px"
//           frameBorder="0"
//           title="Excel Preview"
//         />
//       );
//     }
//     if (fileType.includes("word") || previewFile.name.endsWith(".docx")) {
//       return (
//         <iframe
//           src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
//           width="100%"
//           height="500px"
//           frameBorder="0"
//           title="Word Preview"
//         />
//       );
//     }

//     return <p>Preview not available for this file type.</p>;
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>File Upload & Preview</h2>
//       <input type="file" onChange={handleFileUpload} multiple />
//       <button onClick={handleUpload} style={{ marginLeft: "10px" }}>Upload to Server</button>

//       <h3>Uploaded Files</h3>
//       <ul>
//         {files.map((file, index) => (
//           <li key={index} style={{ margin: "10px 0" }}>
//             <strong>{file.name}</strong>
//             <button style={{ marginLeft: "10px" }} onClick={() => handlePreview(file)}>
//               {previewFile && previewFile.name === file.name ? "Hide Preview" : "Preview"}
//             </button>
//             <button style={{ marginLeft: "10px" }} onClick={() => handleDownload(file)}>
//               Download
//             </button>
//           </li>
//         ))}
//       </ul>

//       <div style={{ marginTop: "20px" }}>
//         {renderPreview()}
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import "./App.css"; // Import our new CSS file

export default function FilePreviewer() {
  const [files, setFiles] = useState([]);
  const [previewFile, setPreviewFile] = useState(null);

  const handleFileUpload = (event) => {
    const newFiles = Array.from(event.target.files);
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handlePreview = (file) => {
    if (previewFile && previewFile.name === file.name) {
      setPreviewFile(null);
    } else {
      setPreviewFile(file);
    }
  };

  const handleDownload = (file) => {
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("No files selected!");
      return;
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const res = await fetch("http://localhost:8080/api/files/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Files uploaded successfully!");
        setFiles([]);
      } else {
        alert("Upload failed!");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading files");
    }
  };

  const renderPreview = () => {
    if (!previewFile) return null;

    const fileType = previewFile.type;
    const url = URL.createObjectURL(previewFile);

    if (fileType.includes("image")) {
      return <img src={url} alt={previewFile.name} className="preview-image" />;
    }
    if (fileType.includes("pdf")) {
      return <iframe src={url} title="PDF Preview" className="preview-frame" />;
    }
    if (fileType.includes("text")) {
      return <iframe src={url} title="Text Preview" className="preview-frame" />;
    }
    if (fileType.includes("sheet") || previewFile.name.endsWith(".xlsx")) {
      return (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
          className="preview-frame"
          title="Excel Preview"
        />
      );
    }
    if (fileType.includes("word") || previewFile.name.endsWith(".docx")) {
      return (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`}
          className="preview-frame"
          title="Word Preview"
        />
      );
    }

    return <p>Preview not available for this file type.</p>;
  };

  return (
    <div className="file-previewer-container">
      <h2>📂 File Upload & Preview</h2>
      <div className="upload-section">
        <input type="file" onChange={handleFileUpload} multiple />
        <button className="upload-btn" onClick={handleUpload}>
          Upload to Server
        </button>
      </div>

      <h3>Uploaded Files</h3>
      <ul className="file-list">
        {files.map((file, index) => (
          <li key={index} className="file-item">
            <span>{file.name}</span>
            <div>
              <button
                className="preview-btn"
                onClick={() => handlePreview(file)}
              >
                {previewFile && previewFile.name === file.name
                  ? "Hide Preview"
                  : "Preview"}
              </button>
              <button
                className="download-btn"
                onClick={() => handleDownload(file)}
              >
                Download
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="preview-section">{renderPreview()}</div>
    </div>
  );
}


