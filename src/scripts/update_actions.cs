using System;
using System.IO;
using System.Text;

class UpdateActions
{
    static void Main(string[] args)
    {
        string srcDir = @"c:\Users\sarth\OneDrive\Desktop\Nexagile\src\pages";
        
        if (!Directory.Exists(srcDir))
        {
            Console.WriteLine($"Directory not found: {srcDir}");
            return;
        }

        string[] files = Directory.GetFiles(srcDir, "*.jsx", SearchOption.AllDirectories);
        
        string oldStr = "alert(\"Action initiated: \" + e.currentTarget.innerText);";
        string newStr = "window.handleAction(e.currentTarget.innerText);";

        foreach (string filepath in files)
        {
            try
            {
                string content = File.ReadAllText(filepath, Encoding.UTF8);
                if (content.Contains(oldStr))
                {
                    string newContent = content.Replace(oldStr, newStr);
                    File.WriteAllText(filepath, newContent, new UTF8Encoding(false)); // Write without BOM
                    Console.WriteLine($"Updated {filepath}");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error processing {filepath}: {ex.Message}");
            }
        }
        
        Console.WriteLine("Replacement complete.");
    }
}
