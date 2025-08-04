-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: travel_agency
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `product`
--

DROP TABLE IF EXISTS `product`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `product` (
  `Product_id` int NOT NULL AUTO_INCREMENT,
  `Product_name` varchar(45) NOT NULL,
  `Product_price` float NOT NULL,
  `Description` varchar(255) NOT NULL,
  `Image` varchar(255) NOT NULL,
  PRIMARY KEY (`Product_id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `product`
--

LOCK TABLES `product` WRITE;
/*!40000 ALTER TABLE `product` DISABLE KEYS */;
INSERT INTO `product` VALUES (1,'Thailand Adventure Backpack',50,'Perfect for hiking and exploring Thailand’s jungle trails.','assets/img/back4.jpg'),(2,'Malaysia Beach Towel',20,'Ideal for lounging at Langkawi or Penang’s sunny beaches.','assets/img/towel1.jpg'),(3,'Indonesia Jungle Boots',75,'Essential for trekking through Indonesia’s rainforests and volcanoes.','assets/img/indoboots.jpg'),(4,'Phuket Beach Hat',25,'Stylish and protective for sunny days in Phuket.','assets/img/phuket6.jpg'),(5,'Bali Sarong',15,'Comfortable and lightweight for visiting temples in Bali.','assets/img/sarong2.jpg'),(6,'Jingdezhen Porcelain',10,'Ideal for adding a touch of elegance to your home with timeless, handcrafted artistry.','assets/img/porc4.jpg'),(7,'Penang Spice Kit',30,'Taste the flavors of Malaysia with this authentic spice kit.','assets/img/spice.jpg'),(8,'Chiang Mai Elephant Plushie',20,'A cute souvenir to remember your visit to Chiang Mai’s elephant sanctuaries.','assets/img/plush.jpg'),(9,'Singapore Travel Adapter',10,'Essential for your electrical gadgets while traveling in Southeast Asia.','assets/img/adapter.jpg'),(10,'Langkawi Sunglasses',35,'Stylish shades perfect for beach adventures in Langkawi.','assets/img/sun.jpg'),(11,'Kuala Lumpur City Tour Ticket',45,'Explore Kuala Lumpur’s iconic sights like Petronas Towers.','assets/img/ticket1.png'),(12,'Tropical Island Beach Shorts',22,'Perfect for island-hopping in Indonesia or Thailand.','assets/img/shorts1.jpg'),(13,'Bali Yoga Mat',28,'Ideal for a peaceful yoga session by the beach.','assets/img/mat.jpg'),(14,'Lacquerware Art',12,'Ideal for bringing vibrant cultural charm to your decor with unique, handcrafted designs.','assets/img/lav.jpg'),(15,'Pineapple Cakes',5,'Ideal for sharing a taste of Taiwan’s sweet traditions with friends and family.','assets/img/cake3.jpg');
/*!40000 ALTER TABLE `product` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-02-02 14:20:27
