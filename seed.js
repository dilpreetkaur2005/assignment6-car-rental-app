const Car = require('./models/Car');

const seedCars = async () => {
  try {
    const count = await Car.countDocuments();
    if (count > 0) {
      console.log('Cars already seeded');
      return;
    }

    const cars = [
      {
        model: 'Tesla Model 3',
        imageUrl: 'https://tesla-cdn.thron.com/delivery/public/image/tesla/1ff765b4-c0f7-4dcb-a27e-6e9c90b1ccf6/bvlatuR/std/1920x1080/Desktop-Model3',
      },
      {
        model: 'Honda Civic',
        imageUrl: 'https://hondanews.com/en-US/honda-automobiles/releases/release-0f4f6b3f3db8458eab5b57a439e252f8-2022-honda-civic-sedan',
      },
      {
        model: 'Toyota Corolla',
        imageUrl: 'https://toyota.scene7.com/is/image/toyota/corolla-2023-gallery-01',
      },
      {
        model: 'Ford Mustang',
        imageUrl: 'https://cdn.motor1.com/images/mgl/k1OY1/s1/2024-ford-mustang-mach-1.jpg',
      },
      {
        model: 'Chevrolet Bolt',
        imageUrl: 'https://media.chevrolet.com/content/dam/chevrolet/na/us/english/index/electric/2024-bolt-ev/01-images/2024-bolt-ev-03.jpg',
      }
    ];

    await Car.insertMany(cars);
    console.log('Seeded cars successfully');
  } catch (error) {
    console.error('Error seeding cars:', error);
  }
};

module.exports = seedCars;
