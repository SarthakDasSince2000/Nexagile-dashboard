using System;
using System.IO;
using System.Text;

class Refactor
{
    static void Main(string[] args)
    {
        string srcDir = @"c:\Users\sarth\OneDrive\Desktop\Nexagile\src";
        string pagesDir = Path.Combine(srcDir, "pages");
        string appFile = Path.Combine(srcDir, "App.jsx");

        string[] pages = new string[]
        {
            "Dashboard", "ProgramTracking", "Quality", "AfterSales",
            "Production", "SupplyChain", "Analytics", "Sustainability", "Settings"
        };

        // Create directories and move files
        foreach (string page in pages)
        {
            string pageJsx = $"{page}.jsx";
            string oldPath = Path.Combine(pagesDir, pageJsx);

            if (File.Exists(oldPath))
            {
                string pageDir = Path.Combine(pagesDir, page);
                Directory.CreateDirectory(pageDir);
                string newPath = Path.Combine(pageDir, pageJsx);
                
                if (File.Exists(newPath)) File.Delete(newPath);
                File.Move(oldPath, newPath);
                Console.WriteLine($"Moved {oldPath} -> {newPath}");

                // Move css if exists
                string pageCss = $"{page}.css";
                string oldCssPath = Path.Combine(pagesDir, pageCss);
                if (File.Exists(oldCssPath))
                {
                    string newCssPath = Path.Combine(pageDir, pageCss);
                    if (File.Exists(newCssPath)) File.Delete(newCssPath);
                    File.Move(oldCssPath, newCssPath);
                }
            }
        }

        // Update App.jsx imports
        if (File.Exists(appFile))
        {
            string content = File.ReadAllText(appFile, Encoding.UTF8);
            
            foreach (string page in pages)
            {
                string oldImport = $"from './pages/{page}'";
                string newImport = $"from './pages/{page}/{page}'";
                content = content.Replace(oldImport, newImport);
            }

            File.WriteAllText(appFile, content, new UTF8Encoding(false)); // No BOM
            Console.WriteLine("Updated App.jsx imports");
        }
    }
}
