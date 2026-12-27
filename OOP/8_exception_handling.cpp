#include <iostream>
#include <stdexcept>
using namespace std;

void checkMarks(int marks) {
    if (marks < 0) {
        throw invalid_argument("Marks cannot be negative.");
    }
    if (marks > 100) {
        throw out_of_range("Marks cannot exceed 100.");
    }
    cout << "Valid marks: " << marks << endl;
}

int main() {
    try {
        checkMarks(120);
    }
    catch (const invalid_argument& e) {
        cout << "Invalid Argument: " << e.what() << endl;
    }
    catch (const out_of_range& e) {
        cout << "Out of Range: " << e.what() << endl;
    }
    catch (...) {
        cout << "Caught an unknown exception." << endl;
    }

    return 0;
}
