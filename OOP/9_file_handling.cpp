#include <iostream>
#include <string>
#include <fstream>
using namespace std;

/*

ifstream (Input File Stream) — Read from a file.
ofstream (Output File Stream) — Write to a file (creates it if it doesn't exist).
fstream (File Stream) — Both read and write to a file.


*/

int main()
{

    // example using ofstream only has write access ;

    string filename = "file.txt";
    string line ; 
    ofstream outFile(filename);

    if (!outFile)
    {
        cout << "file does not exist" << endl;
    }

    outFile << "Name: Aarav" << endl;
    outFile << "Roll No: 101" << endl;
    outFile.close();

    // example using ifstrream ie read only access
    ifstream inFile(filename);
    if (!inFile)
    {
        cout << "file does not exist for reading ..." << endl;
    }

    while (getline(inFile, line))
    {
        cout << "   " << line << endl;
    }
    inFile.close();


    // # 3 fstream using both input and ouput 
    fstream file(filename, ios::in | ios::out | ios::app);
    if (!file) {
        cout << "Error opening file with fstream!" << endl;
        return 1;
    }
    file << "Branch: CSE" << endl; // Write a new line

    file.seekg(0); // Move read pointer back to the start of the file
    cout << "\n3. Reading updated file using fstream:" << endl;
    while (getline(file, line)) {
        cout << "   " << line << endl;
    }
    file.close();

    return 0;
}