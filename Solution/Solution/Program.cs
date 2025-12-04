using Solution;

public class Program
{
    static void Main()
    {
        var students = StudentService.GenerateRandom(10);

        Console.WriteLine("==== BEFORE SORT ====");
        StudentService.Print(students);

        var sorted = StudentService.MergeSort(students);

        Console.WriteLine("\n==== AFTER SORT ====");
        StudentService.Print(sorted);

        var found = StudentService.BinarySearchByAverage(sorted, 8);

        Console.WriteLine("\n==== SEARCH AVG = 8 ====");
        if (found != null)
            Console.WriteLine($"Found: {found.Name}, avg = {found.Average:F2}");
        else
            Console.WriteLine("Not found");
    }
}