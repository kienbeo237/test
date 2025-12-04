namespace Solution;

public class Student
{
    public string Name { get; set; }
    public Score Score { get; set; }

    public double Average => (Score.Math + Score.Physic + Score.Chemistry) / 3.0;
}