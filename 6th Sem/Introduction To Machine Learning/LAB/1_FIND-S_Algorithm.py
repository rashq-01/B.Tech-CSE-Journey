
import csv

num_attribute = 6

print("\nThe total number of attributes are:", num_attribute)

data = []

print("\nThe given training dataset:\n")

with open("1_weather.csv", 'r') as csvfile:
    datareader = csv.reader(csvfile)

    for row in datareader:
        data.append(row)
        print(row)

hypothesis = ['0'] * num_attribute

print("\nInitial hypothesis is:\n", hypothesis)

for j in range(num_attribute):
    hypothesis[j] = data[0][j]

print("\nFIND-S: Finding a maximally specific hypothesis\n")

for i in range(len(data)):
    if data[i][num_attribute] == 'yes':
        for j in range(num_attribute):
            if data[i][j] != hypothesis[j]:
                hypothesis[j] = '?'

print("\nThe maximally specific hypothesis is:\n")
print(hypothesis)
