namespace Solution;

public static class StudentService
{
    private static readonly Random _rnd = new Random();

    public static List<Student> GenerateRandom(int count)
    {
        var students = new List<Student>();
        for (int i = 0; i < count; i++)
        {
            students.Add(new Student
            {
                Name = "Student " + (char)('A' + i),
                Score = new Score
                {
                    Math = _rnd.Next(0, 11),
                    Physic = _rnd.Next(0, 11),
                    Chemistry = _rnd.Next(0, 11)
                }
            });
        }
        return students;
    }
    
    public static List<Student> MergeSort(List<Student> students)
    {
        if (students.Count <= 1)
            return students;

        int mid = students.Count / 2;

        var left = MergeSort(students.GetRange(0, mid));
        var right = MergeSort(students.GetRange(mid, students.Count - mid));

        return Merge(left, right);
    }

    private static List<Student> Merge(List<Student> left, List<Student> right)
    {
        var result = new List<Student>();
        int i = 0, j = 0;

        while (i < left.Count && j < right.Count)
        {
            if (Compare(left[i], right[j]) <= 0)
            {
                result.Add(left[i]);
                i++;
            }
            else
            {
                result.Add(right[j]);
                j++;
            }
        }

        // Add remaining items
        result.AddRange(left.GetRange(i, left.Count - i));
        result.AddRange(right.GetRange(j, right.Count - j));

        return result;
    }
    private static int Compare(Student a, Student b)
    {
        int avgCompare = b.Average.CompareTo(a.Average);
        if (avgCompare != 0)
            return avgCompare;
        return a.Name.CompareTo(b.Name);
    }
    
    public static Student? BinarySearchByAverage(List<Student> students, double target)
    {
        int left = 0;
        int right = students.Count - 1;

        while (left <= right)
        {
            int mid = (left + right) / 2;
            double avg = students[mid].Average;

            if (avg == target)
                return students[mid];

            if (avg > target)
                left = mid + 1;
            else
                right = mid - 1;
        }

        return null; 
    }
    
    
    public static void Print(List<Student> list)
    {
        foreach (var s in list)
        {
            Console.WriteLine(
                $"{s.Name,-12} | AVG = {s.Average,5:F2} | Math={s.Score.Math}, Physic={s.Score.Physic}, Chemistry={s.Score.Chemistry}");
        }
    }
}