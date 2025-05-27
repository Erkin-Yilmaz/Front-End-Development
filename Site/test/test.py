import matplotlib.pyplot as plt

labels = ['Fruit', 'Brood', 'Water/Thee', 'Overige']
sizes = [30, 30, 20, 20]
colors = ['#ff9999', '#66b3ff', '#99ff99', '#ffcc99']

plt.figure(figsize=(6, 6))
plt.pie(sizes, labels=labels, colors=colors, autopct='%1.1f%%', startangle=140)
plt.title('Voedingspatroon (per week)')
plt.tight_layout()  # Zorgt voor een nettere layout
plt.show()