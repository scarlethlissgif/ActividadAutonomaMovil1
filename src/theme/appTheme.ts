import { StyleSheet } from 'react-native';

export const stylesGlobal = StyleSheet.create({

  text: {
    fontSize: 30,
    color: '#b83280',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 25
  },

  contenedor: {
    flex: 1,
    backgroundColor: '#ffeaf4',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12
  },

  buttonText: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center'
  },

  imagen: {
    width: 280,
    height: 280,
    borderRadius: 25,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#ff6fb5',
    shadowColor: '#ff6fb5',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 8,
  },

  boton: {
    backgroundColor: '#ff6fb5',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  inputContainer: {
    width: '100%',
    alignItems: 'center'
  },

  containerBody: {
    width: '100%',
    height: '100%',
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#ffd9ec',
    borderRadius: 18
  },

  input: {
    width: '80%',
    padding: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ff6fb5',
    backgroundColor: '#ffffff',
    marginVertical: 10,
    fontSize: 16,
    color: '#333'
  },

  button: {
    width: '80%',
    paddingVertical: 14,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#ff6fb5',
    shadowColor: '#ff6fb5',
    shadowOpacity: 0.4,
    shadowRadius: 7,
    elevation: 6,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ad1457',
    textAlign: 'center',
    marginTop: 25
  },

  welcomeText: {
    fontSize: 20,
    color: '#c2185b',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 15
  },

});