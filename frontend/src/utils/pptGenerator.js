// ============================================
// POWERPOINT GENERATOR UTILITY
// ============================================
// This file handles converting JSON slide data into actual PowerPoint files
// Uses pptxgenjs library to create .pptx files

import pptxgen from 'pptxgenjs';  // Library for creating PowerPoint files

// ============================================
// GENERATE POWERPOINT FILE
// ============================================
/**
 * Convert JSON slide data into a PowerPoint file
 * 
 * @param {Object} slidesData - Slide data from Gemini AI
 * @returns {Promise<Blob>} - PowerPoint file as a blob (binary data)
 */
export async function generatePPT(slidesData) {
  // Create a new PowerPoint presentation
  const ppt = new pptxgen();
  ppt.title = slidesData.title;  // Set presentation title

  // Loop through each slide in the data and create it
  slidesData.slides.forEach((slideData) => {
    // Add a new blank slide to the presentation
    const slide = ppt.addSlide();

    // ========================================
    // ADD SLIDE TITLE
    // ========================================
    slide.addText(slideData.title, {
      x: 0.5,           // X position (0.5 inches from left)
      y: 0.5,           // Y position (0.5 inches from top)
      w: '90%',         // Width (90% of slide width)
      h: 1,             // Height (1 inch)
      fontSize: 32,     // Large font for title
      bold: true,       // Make it bold
      color: '363636',  // Dark gray color
    });

    // ========================================
    // ADD BULLET POINTS
    // ========================================
    // Only add content if there are bullet points
    if (slideData.content?.length > 0) {
      slide.addText(
        // Convert each content item into a bulleted text object
        slideData.content.map(item => ({ 
          text: item, 
          options: { bullet: true }  // Enable bullet point
        })),
        { 
          x: 0.5,        // X position (0.5 inches from left)
          y: 1.8,        // Y position (1.8 inches from top, below title)
          w: '90%',      // Width (90% of slide width)
          h: 4,          // Height (4 inches)
          fontSize: 18   // Standard reading size
        }
      );
    }

    // ========================================
    // ADD SPEAKER NOTES
    // ========================================
    // Add notes section if notes exist (visible in Presenter view)
    if (slideData.notes) slide.addNotes(slideData.notes);
  });

  // Convert the presentation to a blob (binary file)
  // Blob can be downloaded or saved
  return await ppt.write({ outputType: 'blob' });
}

// ============================================
// DOWNLOAD POWERPOINT FILE
// ============================================
/**
 * Trigger browser download of PowerPoint file
 * 
 * @param {Blob} blob - PowerPoint file data
 * @param {string} title - Filename (will be sanitized)
 */
export function downloadPPT(blob, title = 'presentation') {
  // Create a temporary URL for the blob
  const url = URL.createObjectURL(blob);
  
  // Create a hidden link element
  const link = document.createElement('a');
  link.href = url;  // Set the download URL
  
  // Clean the title: remove special characters, replace with underscores
  // Example: "My Slides!" becomes "My_Slides_"
  link.download = `${title.replace(/[^a-z0-9]/gi, '_')}.pptx`;
  
  // Programmatically click the link to trigger download
  link.click();
  
  // Clean up: remove the temporary URL to free memory
  URL.revokeObjectURL(url);
}

// ============================================
// PDF DOWNLOAD (CURRENTLY DOWNLOADS AS PPTX)
// ============================================
/**
 * Download presentation as PDF
 * NOTE: Currently downloads as PPTX with instructions to convert
 * True PDF generation requires additional libraries
 * 
 * @param {Object} slidesData - Slide data from Gemini AI
 */
export async function downloadPDF(slidesData) {
  // Generate the PowerPoint file
  const blob = await generatePPT(slidesData);
  
  // Download it as PPTX
  downloadPPT(blob, slidesData.title);
  
  // Inform user to manually convert to PDF
  // In future, you could integrate a PDF library here
  alert('Download as PPTX. Convert to PDF using PowerPoint.');
}
